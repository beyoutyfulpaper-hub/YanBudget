const webpush=require("web-push");
const need=["PUSH_SUBSCRIPTION","VAPID_PUBLIC","VAPID_PRIVATE","VAPID_EMAIL"];
for(const k of need)if(!process.env[k]){console.error("Missing secret: "+k);process.exit(1)}
webpush.setVapidDetails("mailto:"+process.env.VAPID_EMAIL,process.env.VAPID_PUBLIC,process.env.VAPID_PRIVATE);
webpush.sendNotification(JSON.parse(process.env.PUSH_SUBSCRIPTION),null,{TTL:7200,urgency:"high"})
  .then(()=>console.log("Reminder sent"))
  .catch(e=>{console.error("Failed",e.statusCode,e.body);process.exit(1)});
