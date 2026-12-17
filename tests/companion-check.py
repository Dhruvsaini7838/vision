import urllib.request,json,re,time,threading,http.server
opener=urllib.request.build_opener(urllib.request.ProxyHandler({}))
class Fixture(http.server.BaseHTTPRequestHandler):
 def do_GET(self):
  self.send_response(200);self.send_header('Content-Type','text/html');self.end_headers();self.wfile.write(b'<html><title>Vision test</title><body><input autofocus id="f" style="position:absolute;top:100px;left:100px;width:300px;height:40px"><button style="position:absolute;top:100px;left:450px" onclick="document.title=document.getElementById(\'f\').value;location.hash=document.title">Submit</button></body></html>')
 def log_message(self,*a):pass
srv=http.server.HTTPServer(('127.0.0.1',0),Fixture);threading.Thread(target=srv.serve_forever,daemon=True).start()
base='http://127.0.0.1:8765'
for _ in range(80):
 try:
  html=opener.open(base,timeout=1).read().decode();break
 except:time.sleep(.25)
else:raise Exception('Companion failed to start')
token=re.search(r'name="vision-token" content="([a-f0-9]+)"',html).group(1)
def command(d):
 r=opener.open(urllib.request.Request(base+'/command',data=json.dumps(d).encode(),headers={'X-Vision-Token':token,'Content-Type':'application/json'}),timeout=25)
 return json.load(r)
u='http://127.0.0.1:'+str(srv.server_port)+'/'
assert command({'type':'navigate','url':u})['url']==u
assert command({'type':'click','x':.16,'y':.16})['url']==u
command({'type':'text','text':'vision-ok'})
result=command({'type':'click','x':.375,'y':.16})
time.sleep(.4)
result=command({'type':'scroll','dy':0})
assert result['url'].endswith('#vision-ok'),result
for _ in range(20):
 frame=opener.open(urllib.request.Request(base+'/frame',headers={'X-Vision-Token':token}),timeout=3).read()
 if frame.startswith(b'\xff\xd8') and len(frame)>1000:break
 time.sleep(.2)
else:raise Exception('No JPEG frame')
try:opener.open(base+'/frame');raise Exception('Unauthorized frame access was not denied')
except urllib.error.HTTPError as e:assert e.code==403
print('PASS: actual Chromium navigation, mouse click, text insertion, form submission, JPEG frame and token authorization')
