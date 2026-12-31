import {createInterface} from 'node:readline';
const send = (o) => process.stdout.write(JSON.stringify(o)+'\n');
send({type:'ready'});
for await (const line of createInterface({input:process.stdin})) {
  const request = JSON.parse(line);
  process.stderr.write('fixture diagnostic\n');
  send({type:'echo', input:request.input, blob:'ñ'.repeat(160000)});
  send({type:'tail', value:'cabaña · 明日'});
}
