import test from 'node:test';
import assert from 'node:assert/strict';
import { catalogoPrecios08, extensionPrecios08, opcionesPrecios08 } from './src/precios08.mjs';

const partida = (data={})=>({dia:12, dinero:600, precio:200, objetos:{switch:'switchboy'}, apto:()=>true,
  debeSalir(){return this.precio===150;}, cafeina08(){return this.estado??'maxima';}, ...data,...extensionPrecios08(data)});

test('500 líneas de voz exactas y distintas, con importes pares, impares y extremos',()=>{
  assert.equal(catalogoPrecios08.length,500);
  assert.equal(new Set(catalogoPrecios08.map(p=>p.precio)).size,500);
  assert.equal(new Set(catalogoPrecios08.map(p=>p.text)).size,500);
  assert.ok(catalogoPrecios08.every(p=>Number.isInteger(p.precio)&&p.precio>=1&&p.precio<=1000&&p.id==='switchboy'&&p.literal));
  const porPrecio = Object.fromEntries(catalogoPrecios08.map(p=>[p.precio,p.text]));
  assert.equal(porPrecio[1],'Tío, te la dejo a un dólar.');
  assert.equal(porPrecio[1000],'Mil dólares. Es que ahora vale más.');
  assert.equal(porPrecio[743],'¡Setecientos cuarenta y tres dólares! Ofertaza.');
  assert.equal(porPrecio[2],'Dos dólares. Pero solamente porque me caes bien.');
});

test('la cotización de 150 nunca produce viaje, se mantiene durante la confirmación y sólo se cobra una vez',()=>{
  let s=partida();
  const rngFor = n=>()=> (catalogoPrecios08.findIndex(p=>p.precio===n)+.5)/500;
  const negociar=opcionesPrecios08(s,'switchboy',false,rngFor(150))[0];
  const oferta=negociar[3].seguir();
  assert.match(oferta.inicio[0].text,/ciento cincuenta/i);
  assert.match(oferta.opciones[0][0],/\$150/);
  assert.equal(s.precio,200);
  assert.equal(s.debeSalir(),false);
  const clave=s.precio08.oferta.clave;
  s=partida(JSON.parse(JSON.stringify(s)));
  assert.equal(s.comprarSwitch08(clave),true);
  assert.equal(s.comprarSwitch08(clave),false);
  assert.equal(s.dinero,450);
  assert.equal(s.objetos.switch,'yo');
  assert.equal(opcionesPrecios08(s,'switchboy').length,0);
});

test('un intento sin saldo no compra, el rechazo permite renegociar y el precio base se conserva',()=>{
  const s=partida({dinero:1,precio:250});
  const cara=s.negociarSwitch08(()=>.9999);
  assert.equal(cara.precio,1000);
  assert.equal(s.comprarSwitch08(cara.clave),false);
  assert.equal(s.cancelarSwitch08(cara.clave),true);
  const barata=s.negociarSwitch08(()=>0);
  assert.equal(barata.precio,1);
  assert.equal(s.comprarSwitch08(cara.clave),false);
  s.estado='normal';
  assert.equal(s.negociarSwitch08(),null);
  assert.equal(s.precio,250);
});
