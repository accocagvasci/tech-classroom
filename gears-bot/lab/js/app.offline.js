(()=>{var ju=window.Blockly,et=window.javascript.javascriptGenerator,Zi=window.javascript.Order,lt={motion:230,forklift:30,sensors:160,control:65,looks:290,sound:20},Xu=[["green","Green"],["yellow","Yellow"],["red","Red"],["blue","Blue"],["white","White"],["black","Black"]],Pf=["C4","D4","E4","F4","G4","A4","B4","C5","D5","E5","F5","G5"].map(i=>[i,i]);ju.common.defineBlocksWithJsonArray([{type:"when_started",message0:"When Started",nextStatement:null,colour:lt.control,tooltip:"Your program starts here."},{type:"move_cm",message0:"move %1 %2 cm",args0:[{type:"field_dropdown",name:"DIR",options:[["forward","FWD"],["backward","BACK"]]},{type:"input_value",name:"CM",check:"Number"}],inputsInline:!0,previousStatement:null,nextStatement:null,colour:lt.motion,tooltip:"40 cm = 1 square."},{type:"spin_deg",message0:"spin %1 %2 degrees",args0:[{type:"field_dropdown",name:"DIR",options:[["right \u21BB","RIGHT"],["left \u21BA","LEFT"]]},{type:"input_value",name:"DEG",check:"Number"}],inputsInline:!0,previousStatement:null,nextStatement:null,colour:lt.motion,tooltip:"Turn on the spot."},{type:"move_tank_for",message0:"move tank with left speed %1 and right speed %2 %3 %4 for %5 %6",args0:[{type:"input_value",name:"left",check:"Number"},{type:"input_value",name:"right",check:"Number"},{type:"field_label",text:"%"},{type:"input_end_row"},{type:"input_value",name:"duration",check:"Number"},{type:"field_dropdown",name:"units",options:[["cm","CM"],["rotations","ROTATIONS"],["degrees","DEGREES"],["seconds","SECONDS"]]}],inputsInline:!0,previousStatement:null,nextStatement:null,colour:lt.motion,tooltip:"Left = Right: straight. Left > Right: turn right. cm = how far the faster wheel rolls."},{type:"move_tank",message0:"move tank with left speed %1 and right speed %2 %3",args0:[{type:"input_value",name:"left",check:"Number"},{type:"input_value",name:"right",check:"Number"},{type:"field_label",text:"%"}],inputsInline:!0,previousStatement:null,nextStatement:null,colour:lt.motion,tooltip:"Keeps moving until you stop it."},{type:"stop",message0:"stop moving",previousStatement:null,nextStatement:null,colour:lt.motion},{type:"fork_up",message0:"lift fork up \u2191",previousStatement:null,nextStatement:null,colour:lt.forklift,tooltip:"Picks up a pallet sitting on the fork."},{type:"fork_down",message0:"lower fork down \u2193",previousStatement:null,nextStatement:null,colour:lt.forklift,tooltip:"Puts the pallet down."},{type:"safety_sound",message0:"play safety sound \u{1F50A}",previousStatement:null,nextStatement:null,colour:lt.forklift,tooltip:"Warns people nearby. Play it before the fork goes up or down."},{type:"color_sees",message0:"color sensor sees %1",args0:[{type:"field_dropdown",name:"COLOR",options:Xu}],output:"Boolean",colour:lt.sensors,tooltip:"Looks at the floor just in front of the robot."},{type:"color_name",message0:"color sensor color name",output:"String",colour:lt.sensors},{type:"color_value",message0:"%1",args0:[{type:"field_dropdown",name:"COLOR",options:Xu}],output:"String",colour:lt.sensors},{type:"ultrasonic",message0:"ultrasonic distance in cm",output:"Number",colour:lt.sensors,tooltip:"Distance to the wall in front."},{type:"gyro_angle",message0:"gyro angle",output:"Number",colour:lt.sensors,tooltip:"Degrees turned. Right is +, left is \u2212."},{type:"reset_gyro",message0:"reset gyro",previousStatement:null,nextStatement:null,colour:lt.sensors},{type:"touch_pressed",message0:"touch sensor is pressed",output:"Boolean",colour:lt.sensors,tooltip:"True when the front of the robot touches something."},{type:"sleep",message0:"sleep for %1 seconds",args0:[{type:"input_value",name:"seconds",check:"Number"}],inputsInline:!0,previousStatement:null,nextStatement:null,colour:lt.control},{type:"wait_until",message0:"Wait until %1",args0:[{type:"input_value",name:"value",check:"Boolean"}],previousStatement:null,nextStatement:null,colour:lt.control},{type:"forever",message0:"repeat forever %1 %2",args0:[{type:"input_dummy"},{type:"input_statement",name:"DO"}],previousStatement:null,colour:"%{BKY_LOOPS_HUE}"},{type:"say",message0:"say %1",args0:[{type:"input_value",name:"TEXT"}],inputsInline:!0,previousStatement:null,nextStatement:null,colour:lt.looks,tooltip:"Shows a speech bubble above the robot."},{type:"beep",message0:"beep",previousStatement:null,nextStatement:null,colour:lt.sound},{type:"play_tone",message0:"play tone %1 Hz for %2 seconds",args0:[{type:"input_value",name:"HZ",check:"Number"},{type:"input_value",name:"SECONDS",check:"Number"}],inputsInline:!0,previousStatement:null,nextStatement:null,colour:lt.sound,tooltip:"Higher Hz = higher sound. 440 Hz is the note A."},{type:"play_note",message0:"play note %1 for %2 seconds",args0:[{type:"field_dropdown",name:"NOTE",options:Pf},{type:"input_value",name:"SECONDS",check:"Number"}],inputsInline:!0,previousStatement:null,nextStatement:null,colour:lt.sound}]);var qt=i=>({shadow:{type:"math_number",fields:{NUM:i}}}),If=i=>({shadow:{type:"text",fields:{TEXT:i}}});function Yu(i){let e=i.world.type=="warehouse",t=i.tankOnly??i.world.type=="drive";return{kind:"categoryToolbox",contents:[{kind:"category",name:"Motion",colour:lt.motion,contents:[...t?[]:[{kind:"block",type:"move_cm",fields:{DIR:"FWD"},inputs:{CM:qt(40)}},{kind:"block",type:"spin_deg",fields:{DIR:"RIGHT"},inputs:{DEG:qt(90)}}],{kind:"block",type:"move_tank_for",fields:{units:"CM"},inputs:{left:qt(50),right:qt(50),duration:qt(40)}},{kind:"block",type:"move_tank",inputs:{left:qt(50),right:qt(50)}},{kind:"block",type:"stop"}]},...e?[{kind:"category",name:"Forklift",colour:lt.forklift,contents:[{kind:"block",type:"safety_sound"},{kind:"block",type:"fork_up"},{kind:"block",type:"fork_down"}]}]:[],{kind:"category",name:"Sensors",colour:lt.sensors,contents:[{kind:"block",type:"color_sees",fields:{COLOR:"Yellow"}},{kind:"block",type:"ultrasonic"},{kind:"block",type:"touch_pressed"},{kind:"block",type:"gyro_angle"},{kind:"block",type:"reset_gyro"},{kind:"block",type:"color_name"},{kind:"block",type:"say",inputs:{TEXT:{block:{type:"color_name"}}}},{kind:"block",type:"color_value",fields:{COLOR:"Yellow"}}]},{kind:"category",name:"Control",colour:lt.control,contents:[{kind:"block",type:"when_started"},{kind:"block",type:"sleep",inputs:{seconds:qt(1)}},{kind:"block",type:"wait_until"},{kind:"block",type:"controls_if"},{kind:"block",type:"controls_if",extraState:{hasElse:!0}}]},{kind:"category",name:"Loops",colour:"%{BKY_LOOPS_HUE}",contents:[{kind:"block",type:"controls_repeat_ext",inputs:{TIMES:qt(4)}},{kind:"block",type:"forever"},{kind:"block",type:"controls_whileUntil",fields:{MODE:"UNTIL"}}]},{kind:"category",name:"Logic",colour:"%{BKY_LOGIC_HUE}",contents:[{kind:"block",type:"logic_compare",fields:{OP:"LT"},inputs:{B:qt(20)}},{kind:"block",type:"logic_operation"},{kind:"block",type:"logic_negate"},{kind:"block",type:"logic_boolean"}]},{kind:"category",name:"Math",colour:"%{BKY_MATH_HUE}",contents:[{kind:"block",type:"math_number",fields:{NUM:0}},{kind:"block",type:"math_arithmetic",inputs:{A:qt(1),B:qt(1)}}]},{kind:"category",name:"Looks",colour:lt.looks,contents:[{kind:"block",type:"say",inputs:{TEXT:{block:{type:"color_name"}}}},{kind:"block",type:"say",inputs:{TEXT:If("Yellow!")}},{kind:"block",type:"text",fields:{TEXT:"Hello"}},{kind:"block",type:"text_join"}]},{kind:"category",name:"Sound",colour:lt.sound,contents:[{kind:"block",type:"beep"},{kind:"block",type:"play_note",fields:{NOTE:"C4"},inputs:{SECONDS:qt(.5)}},{kind:"block",type:"play_tone",inputs:{HZ:qt(440),SECONDS:qt(.5)}}]},{kind:"category",name:"Variables",colour:"%{BKY_VARIABLES_HUE}",custom:"VARIABLE"}]}}var Jl={blocks:{languageVersion:0,blocks:[{type:"when_started",x:40,y:40,deletable:!1}]}},sn=(i,e,t="0")=>et.valueToCode(i,e,Zi.NONE)||t,$t=i=>i+`
`;et.forBlock.when_started=()=>"";et.forBlock.move_cm=i=>$t(`await R.moveCm('${i.getFieldValue("DIR")}', ${sn(i,"CM")});`);et.forBlock.spin_deg=i=>$t(`await R.spin('${i.getFieldValue("DIR")}', ${sn(i,"DEG")});`);et.forBlock.move_tank_for=i=>$t(`await R.tankFor(${sn(i,"left")}, ${sn(i,"right")}, ${sn(i,"duration")}, '${i.getFieldValue("units")}');`);et.forBlock.move_tank=i=>$t(`R.tank(${sn(i,"left")}, ${sn(i,"right")});`);et.forBlock.stop=()=>$t("R.stop();");et.forBlock.fork_up=()=>$t("await R.forkUp();");et.forBlock.fork_down=()=>$t("await R.forkDown();");et.forBlock.color_sees=i=>[`R.colorIs('${i.getFieldValue("COLOR")}')`,Zi.FUNCTION_CALL];et.forBlock.color_name=()=>["R.colorName()",Zi.FUNCTION_CALL];et.forBlock.color_value=i=>[`'${i.getFieldValue("COLOR")}'`,Zi.ATOMIC];et.forBlock.ultrasonic=()=>["R.distance()",Zi.FUNCTION_CALL];et.forBlock.gyro_angle=()=>["R.gyro()",Zi.FUNCTION_CALL];et.forBlock.reset_gyro=()=>$t("R.resetGyro();");et.forBlock.touch_pressed=()=>["R.touch()",Zi.FUNCTION_CALL];et.forBlock.sleep=i=>$t(`await R.sleep(${sn(i,"seconds")});`);et.forBlock.wait_until=i=>$t(`while (!(${sn(i,"value","false")})) { await R.tick(); }`);et.forBlock.forever=i=>`while (true) {
${et.addLoopTrap(et.statementToCode(i,"DO"),i)}}
`;et.forBlock.say=i=>$t(`R.say(${sn(i,"TEXT","''")});`);et.forBlock.beep=()=>$t("await R.beep();");et.forBlock.safety_sound=()=>$t("await R.safetySound();");et.forBlock.play_tone=i=>$t(`await R.tone(${sn(i,"HZ")}, ${sn(i,"SECONDS")});`);et.forBlock.play_note=i=>$t(`await R.note('${i.getFieldValue("NOTE")}', ${sn(i,"SECONDS")});`);et.STATEMENT_PREFIX=`R.hl(%1);
`;et.INFINITE_LOOP_TRAP=`await R.tick();
`;et.addReservedWords("R");function Ql(i){return i.getTopBlocks(!0).find(e=>e.type=="when_started"&&e.isEnabled())||null}function Ki(i,e=null){let t=e||Ql(i);if(!t)return null;et.init(i);let n=et.blockToCode(t);return et.finish(n)}function Ia(i){let e=i;for(;e&&e.getSurroundParent();)e=e.getSurroundParent();if(!e||e.type=="when_started")return null;let t=e.getRootBlock();return t.type=="when_started"&&t.isEnabled()?e:null}var Lf=["controls_repeat_ext","forever","controls_whileUntil"],Df=["controls_if","wait_until","color_sees","color_name","ultrasonic","gyro_angle","touch_pressed"];function Nf(i){let e=Ql(i);return e?e.getDescendants(!0).filter(t=>t.isEnabled()):[]}function La(i){let e=Nf(i),t=new Set(e.map(n=>n.type));return{statements:e.filter(n=>n.previousConnection).length,loops:Lf.some(n=>t.has(n)),sensing:Df.some(n=>t.has(n)),say:t.has("say"),sayColour:e.some(n=>n.type=="say"&&n.getDescendants(!1).some(s=>s.type=="color_name")),sound:["beep","play_tone","play_note","safety_sound"].some(n=>t.has(n))}}function qu(i){let e=Ql(i);if(!e)return'(no "When Started" block)';let{VALUE:t,STATEMENT:n}=ju.inputs.inputTypes,s=l=>l.fieldRow.map(c=>c.getText().replace(/[\u200e\u200f]/g,"").trim()).filter(Boolean),r=l=>l?l.type=="text"?`"${l.getFieldValue("TEXT")}"`:l.inputList.flatMap(c=>[...s(c),...c.type==t?[r(c.connection.targetBlock())]:[]]).join(" "):"\u2026",a=[],o=(l,c)=>{for(let h=l;h;h=h.getNextBlock()){if(!h.isEnabled())continue;let u=[],d=()=>{u.length&&a.push("  ".repeat(c)+u.join(" ")),u=[]};for(let p of h.inputList)u.push(...s(p)),p.type==t&&u.push(r(p.connection.targetBlock())),p.type==n&&(d(),o(p.connection.targetBlock(),c+1));d()}};return a.push("When Started"),o(e.getNextBlock(),1),a.join(`
`)}function $u(i,e,t){let n=parseFloat(t);function s(){let m=n+=1831565813;m=Math.imul(m^m>>>15,m|1),m^=m+Math.imul(m^m>>>7,m|61);let _=((m^m>>>14)>>>0)/4294967296;return n=_*4294967296,_}let r=Array.from({length:i},()=>new Array(e).fill(!1)),a=Array.from({length:i},()=>new Array(e-1).fill(!0)),o=Array.from({length:i-1},()=>new Array(e).fill(!0)),l=[],c={r:0,c:0},h=1;r[0][0]=!0;function u(m,_){let f=c.r+m,g=c.c+_;return f<0||f>=i||g<0||g>=e?!0:r[f][g]}function d(){let m=[];if(u(-1,0)||m.push([-1,0]),u(1,0)||m.push([1,0]),u(0,-1)||m.push([0,-1]),u(0,1)||m.push([0,1]),m.length==0)return null;let _=m[Math.floor(s()*m.length)];return{r:c.r+_[0],c:c.c+_[1]}}function p(m,_){m.r==_.r?a[m.r][Math.min(m.c,_.c)]=!1:o[Math.min(m.r,_.r)][m.c]=!1}for(;h<i*e;){let m=d();m==null?c=l.pop():(p(c,m),r[m.r][m.c]=!0,h++,l.push(c),c=m)}return{rows:i,columns:e,colWalls:a,rowWalls:o}}var Xe=(i,e,t,n)=>({minX:i,minY:e,maxX:t,maxY:n}),ri=(i,e,t)=>i>=t.minX&&i<=t.maxX&&e>=t.minY&&e<=t.maxY,it={x:150,y:300,outer:110,island:40,lineR:41,edgeR:109},Zu=40/Math.PI,yt={rampSign:{x:-425,y:-200},loopStart:{x:-425,y:-260},loopR:9*Zu,bridgeEndY:-420,rampEndY:-620,mergeR:4*Zu,top:40},Ku={x:yt.loopStart.x+yt.loopR,y:yt.loopStart.y},Da={x:yt.loopStart.x+yt.mergeR,y:yt.rampEndY},tt=yt.rampEndY-yt.mergeR,td=27,Na=50,nd=65,Sn={rowsX:[150,450],rowsY:[tt-100,tt+35,tt+100,tt+235],eastX:520,wallY:tt+300,empty:{row:3,bay:3}},Ju=Sn.rowsX[0]+Sn.empty.bay*Na,Mr=Xe(Ju,Sn.rowsY[3],Ju+Na,Sn.wallY);function Uf(){let i=[];return Sn.rowsY.forEach((e,t)=>{for(let n=0;n<6;n++){if(t==Sn.empty.row&&n==Sn.empty.bay)continue;let s=Sn.rowsX[0]+(n+.5)*Na,r=e+nd/2;i.push({...Xe(s-13,r-22,s+13,r+22),kind:"car"})}}),i}function ec(i,[e,t],[n,s],r,a){let o=Math.max(1,Math.ceil(Math.hypot(n-e,s-t)/5));return{name:i,pts:Array.from({length:o+1},(l,c)=>({x:e+(n-e)*c/o,y:t+(s-t)*c/o,z:r+(a-r)*c/o}))}}function tc(i,e,t,n,s,r,a){let o=Math.ceil(Math.abs(s-n)/3);return{name:i,pts:Array.from({length:o+1},(l,c)=>{let h=(n+(s-n)*c/o)*Math.PI/180;return{x:e.x+t*Math.cos(h),y:e.y+t*Math.sin(h),z:r+(a-r)*c/o}})}}var Ti=yt.loopStart,ic=[ec("entry",[Ti.x,yt.rampSign.y],[Ti.x,Ti.y],0,0),tc("loop1",Ku,yt.loopR,180,360,0,yt.top/2),tc("loop2",Ku,yt.loopR,360,540,yt.top/2,yt.top),ec("bridge",[Ti.x,Ti.y],[Ti.x,yt.bridgeEndY],yt.top,yt.top),ec("ramp",[Ti.x,yt.bridgeEndY],[Ti.x,yt.rampEndY],yt.top,0),tc("merge",Da,yt.mergeR,180,270,0,0)];function Of(i,e,t){let n=null;for(let s=1;s<i.pts.length;s++){let r=i.pts[s-1],a=i.pts[s],o=a.x-r.x,l=a.y-r.y,c=Math.max(0,Math.min(1,((e-r.x)*o+(t-r.y)*l)/(o*o+l*l))),h=Math.hypot(e-(r.x+c*o),t-(r.y+c*l));h<=td&&(!n||h<n.d)&&(n={d:h,z:r.z+(a.z-r.z)*c})}return n?n.z:null}function Ff(i){let e=[],t=[];return i.pts.forEach((n,s)=>{let r=i.pts[Math.max(0,s-1)],a=i.pts[Math.min(i.pts.length-1,s+1)],o=Math.hypot(a.x-r.x,a.y-r.y),l=(a.x-r.x)/o,c=(a.y-r.y)/o;e.push([n.x-c*25,n.y+l*25,n.z]),t.push([n.x+c*25,n.y-l*25,n.z])}),{left:e,right:t}}var Qu=[Xe(-150,-300,400,-200),Xe(400,-300,500,-200),Xe(400,-200,500,250),Xe(400,250,500,350),Xe(247,250,400,350),Xe(100,397,200,480),Xe(100,110,200,203),Xe(-400,250,53,350),Xe(-500,250,-400,350),Xe(-620,250,-500,350),Xe(-500,-200,-400,250),Xe(-640,tt-76,100,tt+26),Xe(100,tt-76,150,tt+35),Xe(150,tt-100,520,tt+300)];function Bf(){let i=[],e=(...o)=>{for(let l=1;l<o.length;l++)i.push([o[l-1],o[l]])},t=Math.sqrt(it.edgeR**2-2401);e([-150,-299],[499,-299],[499,349],[150+t,349]),e([-150,-201],[401,-201],[401,251],[150+t,251]),e([-149,-299],[-149,-201]),e([-150,-250],[400,-250]),e([450,-200],[450,250]),e([400,300],[it.x+it.edgeR,300]);let n=Math.asin(49/it.edgeR)*180/Math.PI;for(let o of[0,90,180,270])e(...ed(it.edgeR,o+n,o+90-n));e(...ed(it.lineR,0,360)),e([101,300+t],[101,480]),e([199,300+t],[199,480]),e([150,300+it.edgeR],[150,480]),e([101,300-t],[101,111],[199,111],[199,300-t]),e([150,300-it.edgeR],[150,112]),e([150-t,349],[-620,349]),e([150-t,251],[-399,251]),e([it.x-it.edgeR,300],[-400,300]),e([-501,251],[-620,251]),e([-500,300],[-620,300]),e([-399,251],[-399,-200]),e([-501,251],[-501,-200],[-450,-200]),e([-450,250],[-450,-200]);for(let o of ic){let{left:l,right:c}=Ff(o);e(...l),e(...o.name=="merge"?c.filter(h=>h[1]>tt+25):c)}let s=Da.x-Math.sqrt((yt.mergeR+25)**2-(tt+25-Da.y)**2);e([-640,tt+25],[s,tt+25]),e([Da.x,tt+25],[100,tt+25]),e([-640,tt-25],[100,tt-25]),e([-640,tt-75],[100,tt-75]);let[r,a]=Sn.rowsX;for(let o of Sn.rowsY)for(let l=r;l<=a;l+=Na)e([l,o],[l,o+nd]);return e([r,tt+100],[a,tt+100]),i}function ed(i,e,t,n=4){let s=[],r=Math.max(1,Math.ceil((t-e)/n));for(let a=0;a<=r;a++){let o=(e+(t-e)*a/r)*Math.PI/180;s.push([it.x+i*Math.cos(o),it.y+i*Math.sin(o)])}return s}var nc={lights:Xe(402,50,448,54),stopSign:Xe(-404,252,-400,298)},Ji={lights:Xe(402,20,448,50),school:Xe(-300,252,-60,298),stop:Xe(-400,252,-370,298),ramp:Xe(-449,-230,-401,-200),bay:Xe(Mr.minX+2,Mr.minY+1,Mr.maxX-2,Mr.maxY)},kf=[{...Xe(150,tt-112,532,tt-100),kind:"wall"},{...Xe(520,tt-100,532,tt+300),kind:"wall"},{...Xe(150,tt+300,532,tt+312),kind:"wall"},...Uf()],Hf=[{id:"straight",title:"Drive straight",goal:"Drive to the first corner. Stay in your lane.",zone:Xe(330,-250,400,-200)},{id:"turn1",title:"Turn left",goal:"Turn left into the next road.",zone:Xe(400,-150,450,-100)},{id:"lights",title:"Traffic lights",goal:"Red: stop before the line. Green: go.",zone:Xe(400,90,450,150)},{id:"turn2",title:"Turn left",goal:"Turn left at the top corner.",zone:Xe(290,250,360,300)},{id:"roundabout",title:"Roundabout",goal:"Go straight through: 2nd exit. Keep left of the island.",zone:Xe(-40,250,20,300)},{id:"school",title:"School zone",goal:"Slow down to 30% or less on the yellow road.",zone:Xe(-350,250,-310,300)},{id:"stop",title:"Stop sign",goal:"Stop on the red for 2 seconds. Then turn left.",zone:Xe(-450,170,-400,220)},{id:"follow",title:"Follow the car",goal:"Don't hit the car in front. Drive to the blue RAMP sign.",zone:Xe(-450,-235,-400,-185)},{id:"flyover",title:"Spiral flyover",goal:"Go up the spiral: once all the way round, then over the bridge.",zone:Xe(-450,-420,-400,-380),minElev:30},{id:"merge",title:"Merge",goal:"Come down the ramp. Turn left into the main road. Keep left.",zone:Xe(-300,tt-25,-250,tt+25)},{id:"park",title:"Park",goal:"Drive round the parked cars to the empty blue bay. Stop about 10 cm from the wall.",park:{bay:Mr,wallY:Sn.wallY}}],id=30,rc=50,Es=-400;function sd(){let i=Bf(),e=i.map(([[r,a,o=0],[l,c,h=0]])=>{let u=l-r,d=c-a,p=Math.hypot(u,d);return{x:(r+l)/2,y:(a+c)/2,heading:Math.atan2(u,d),hw:1,hl:p/2+1,minX:Math.min(r,l)-1,maxX:Math.max(r,l)+1,minY:Math.min(a,c)-1,maxY:Math.max(a,c)+1,x1:r,y1:a,x2:l,y2:c,z1:o,z2:h,z:(o+h)/2}}),t=(r,a)=>{let o=Math.hypot(r-it.x,a-it.y);return o<it.island?!1:o<=it.outer||Qu.some(l=>ri(r,a,l))},n=(r,a,o=0)=>{let l=[];t(r,a)&&l.push(0);for(let h of ic){let u=Of(h,r,a);u!=null&&l.push(u)}if(!l.length)return{ok:!1,elev:o};let c=l.reduce((h,u)=>Math.abs(u-o)<Math.abs(h-o)?u:h);return Math.abs(c-o)<=8?{ok:!0,elev:c}:{ok:!1,elev:o}},s=(r,a,o=0)=>e.some(l=>{if(Math.abs(l.z-o)>8||r<l.minX||r>l.maxX||a<l.minY||a>l.maxY)return!1;let c=l.x2-l.x1,h=l.y2-l.y1,u=Math.max(0,Math.min(1,((r-l.x1)*c+(a-l.y1)*h)/(c*c+h*h)));return Math.hypot(r-(l.x1+u*c),a-(l.y1+u*h))<=1});return{type:"drive",width:1200,height:1290,center:{x:-40,y:-165},start:{x:-60,y:-225,heading:90},walls:kf,zones:[],roads:Qu,ribbons:ic,ribbonHalf:td,strips:i,lineShapes:e,pads:Ji,stopLines:nc,roundabout:it,steps:Hf,mainY:tt,reference:Vf,demoSeed:Gf,onRoad:t,surfaceAt:n,colorAt(r,a,o,l=0){return l>8?s(r,a,l)?"White":n(r,a,l).ok?"Black":"None":ri(r,a,Ji.lights)?o?o.light(o.time).color:"Red":ri(r,a,Ji.school)?"Yellow":ri(r,a,Ji.stop)?"Red":ri(r,a,Ji.ramp)||ri(r,a,Ji.bay)?"Blue":ri(r,a,nc.lights)||ri(r,a,nc.stopSign)||s(r,a,l)?"White":n(r,a,l).ok?"Black":"None"},zoneAt:()=>null,inSchool:(r,a)=>ri(r,a,Ji.school),createDynamic:r=>new sc(r)}}function zf(i){let e=i>>>0;return()=>{let t=e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var ai={hw:15,hl:23,speed:12,start:{x:-425,y:130},turnY:-90,endX:-575},sc=class{constructor(e){let t=zf(e||1);this.seed=e,this.time=0,this.green=5+t()*3,this.amber=3,this.red=6+t()*4,this.offset=t()*(this.green+this.amber+this.red),this.brakes=[{at:40+t()*60,for:1.5+t()*1.5},{at:140+t()*50,for:1.5+t()*1.5}],this.car={x:ai.start.x,y:ai.start.y,heading:Math.PI,state:"waiting",travelled:0,wait:0,brakeIndex:0}}light(e){let t=this.green+this.amber+this.red,n=(e+this.offset)%t;return n<this.green?{color:"Green",remaining:this.green-n}:n<this.green+this.amber?{color:"Yellow",remaining:this.green+this.amber-n}:{color:"Red",remaining:t-n}}step(e,t){this.time+=e;let n=this.car,{f:s}={f:{x:Math.sin(t.pose.heading),y:Math.cos(t.pose.heading)}},r=t.pose.x+s.x*10;if(n.state=="waiting"){r<=Es&&t.pose.y>240&&t.pose.y<320&&(n.state="driving");return}if(n.state=="driving"){let a=this.brakes[n.brakeIndex];if(a&&n.travelled>=a.at){n.state="braking",n.wait=a.for,n.brakeIndex++;return}let o=Math.min(ai.speed*e,n.y-ai.turnY);n.y-=o,n.travelled+=o,n.y<=ai.turnY&&(n.state="turning")}else n.state=="braking"?(n.wait-=e,n.wait<=0&&(n.state="driving")):n.state=="turning"?(n.heading=Math.min(1.5*Math.PI,n.heading+e*Math.PI/2/1.2),n.heading>=1.5*Math.PI&&(n.state="leaving")):n.state=="leaving"&&(n.x=Math.max(ai.endX,n.x-15*e),n.x<=ai.endX&&(n.state="parked"))}snapshot(){return{time:this.time,car:{...this.car}}}restore(e){this.time=e.time,this.car={...e.car}}obstacles(){let e=this.car;return e.state=="parked"?[]:[{x:e.x,y:e.y,heading:e.heading,hw:ai.hw,hl:ai.hl,kind:"car"}]}},Gf=3,Vf=`
// 1 Drive straight to the middle of the corner
await R.tankFor(50, 50, 485, 'CM');
// 2 Spin left 90\xB0 (each wheel 20 cm)
await R.tankFor(-50, 50, 20, 'CM');
// 3 Drive until the light pad, wait for green
R.tank(50, 50);
while (R.colorName() == 'Black') { await R.tick(); }
if (R.colorName() != 'Green') {
  R.stop();
  while (R.colorName() != 'Green') { await R.tick(); }
}
await R.tankFor(50, 50, 261, 'CM');
// 4 Spin left at the top corner
await R.tankFor(-50, 50, 20, 'CM');
// 5 Roundabout: go around the south side of the island
await R.tankFor(50, 50, 185, 'CM');
await R.tankFor(-50, 50, 10, 'CM');
await R.tankFor(50, 50, 60.8, 'CM');
await R.tankFor(50, -50, 10, 'CM');
await R.tankFor(50, 50, 94, 'CM');
await R.tankFor(50, -50, 10, 'CM');
await R.tankFor(50, 50, 60.8, 'CM');
await R.tankFor(-50, 50, 10, 'CM');
// 6 School zone: slow on yellow
R.tank(50, 50);
while (!R.colorIs('Yellow')) { await R.tick(); }
R.tank(25, 25);
while (R.colorIs('Yellow')) { await R.tick(); }
R.tank(50, 50);
// 7 Stop sign: stop on red for 2 s, then turn left
while (!R.colorIs('Red')) { await R.tick(); }
R.stop();
await R.sleep(2);
await R.tankFor(50, 50, 61, 'CM');
await R.tankFor(-50, 50, 20, 'CM');
// 8 Follow the car until the blue RAMP sign
while (!R.colorIs('Blue')) {
  if (R.distance() < 30) { R.stop(); } else { R.tank(40, 40); }
  await R.tick();
}
// 9 Spiral flyover: to the start of the loop, once round, over the bridge and down the ramp
await R.tankFor(50, 50, 66, 'CM');
await R.tankFor(40, 50, 800, 'CM');
await R.tankFor(50, 50, 360, 'CM');
// 10 Merge: turn left into the main road
await R.tankFor(30, 50, 100, 'CM');
// 11 Park: to the end of the car park, round the middle row, into the empty bay
R.tank(50, 50);
while (R.distance() > 25) { await R.tick(); }
R.stop();
await R.tankFor(-50, 50, 20, 'CM');
await R.tankFor(50, 50, 200, 'CM');
await R.tankFor(-50, 50, 20, 'CM');
await R.tankFor(50, 50, 160, 'CM');
await R.tankFor(50, -50, 20, 'CM');
R.tank(20, 20);
while (R.distance() > 10) { await R.tick(); }
R.stop();
await R.sleep(1.5);
`;var Oe={wheelCircumference:40,wheelRadius:40/(2*Math.PI),track:80/Math.PI,maxWheelSpeed:360,halfWidth:14,halfLength:10,colorSensorAhead:6,sonarAhead:10,sonarMax:255},Ht={tineStart:8,tineEnd:44,halfWidth:10,carryAhead:40,top:12,speed:12},Ts=9,br=.01,ac=Math.PI/180,Qi=class{constructor(e,t=1){this.world=e,this.walls=e.walls.map(Wf),this.reset(t)}reset(e=this.seed){this.seed=e,this.dyn=this.world.createDynamic?this.world.createDynamic(e):null;let t=this.world.start;this.pose={x:t.x,y:t.y,heading:t.heading*ac},this.time=0,this.motion=null,this.wheels={left:0,right:0},this.gyroZero=this.pose.heading,this.trail=[{x:t.x,y:t.y}],this.bumps=0,this.lastBump=null,this.elev=0,this.level=this.world.surfaceAt?this.world.surfaceAt(t.x,t.y,0):null,this.fork=this.world.robot?.fork?{height:0,target:0,move:null}:null,this.pallets=(this.world.pallets||[]).map((n,s)=>({id:s,color:n.color,x:n.x,y:n.y,heading:0,carried:!1,everLifted:!1}))}snapshot(){let e=this.motion;return structuredClone({pose:this.pose,time:this.time,wheels:this.wheels,gyroZero:this.gyroZero,motion:e&&{left:e.left,right:e.right,duration:e.duration,t:e.t,from:e.from,wheelsFrom:e.wheelsFrom},trailLen:this.trail.length,bumps:this.bumps,lastBump:this.lastBump,elev:this.elev,level:this.level,fork:this.fork&&{height:this.fork.height,target:this.fork.target},pallets:this.pallets,speech:this.speech??"",dyn:this.dyn?.snapshot?this.dyn.snapshot():null})}restore(e){let t=structuredClone(e);Object.assign(this,{pose:t.pose,time:t.time,wheels:t.wheels,gyroZero:t.gyroZero,bumps:t.bumps,lastBump:t.lastBump,elev:t.elev,level:t.level,pallets:t.pallets,speech:t.speech}),this.motion=t.motion?{...t.motion,done:!1,bumped:!1}:null,this.trail.length=Math.min(this.trail.length,t.trailLen),this.fork&&t.fork&&Object.assign(this.fork,t.fork,{move:null}),this.dyn&&t.dyn&&this.dyn.restore(t.dyn)}get carried(){return this.pallets.find(e=>e.carried)||null}drive(e,t,n=1/0){return this.motion={left:e,right:t,duration:n,t:0,from:{...this.pose},wheelsFrom:{...this.wheels},done:!1,bumped:!1},(n<=0||e==0&&t==0&&n==1/0)&&this.finishMotion(),this.motion}stop(){this.motion&&this.finishMotion()}finishMotion(){this.motion.done=!0,this.motion=null}moveFork(e){let t=this.fork,n={done:!1};if(!t)return n.done=!0,n;if(e=Math.max(0,Math.min(Ht.top,e)),e>t.height&&t.height<=.5&&!this.carried){let s=this.palletOnFork();s&&(s.carried=!0,s.everLifted=!0,s.relHeading=s.heading-this.pose.heading)}return t.move&&(t.move.done=!0),t.target=e,t.move=n,e==t.height&&this.finishFork(),n}finishFork(){let e=this.fork,t=this.carried;t&&e.height==0&&Object.assign(t,this.carriedPose(this.pose,t),{carried:!1}),e.move&&(e.move.done=!0),e.move=null}palletOnFork(){let{f:e,r:t}=Qt(this.pose.heading),n=null;for(let s of this.pallets){if(s.carried)continue;let r=s.x-this.pose.x,a=s.y-this.pose.y,o=r*e.x+a*e.y,l=r*t.x+a*t.y,c=Math.abs(((s.heading-this.pose.heading)/ac%90+135)%90-45);o>=30&&o<=46&&Math.abs(l)<=7&&c<=20&&(!n||Math.abs(o-40)<n.score)&&(n={p:s,score:Math.abs(o-40)})}return n?n.p:null}carriedPose(e,t){let{f:n}=Qt(e.heading);return{x:e.x+n.x*Ht.carryAhead,y:e.y+n.y*Ht.carryAhead,heading:e.heading+(t.relHeading||0)}}poseAfter(e,t){let n=Oe.wheelCircumference,s=e.left*t/360*n,r=e.right*t/360*n,a=(s+r)/2,o=(s-r)/Oe.track,l=e.from.heading;if(Math.abs(o)<1e-12)return{x:e.from.x+Math.sin(l)*a,y:e.from.y+Math.cos(l)*a,heading:l};let c=a/o;return{x:e.from.x+c*(Math.cos(l)-Math.cos(l+o)),y:e.from.y+c*(Math.sin(l+o)-Math.sin(l)),heading:l+o}}applyMotion(e,t){e.t=t,this.pose=this.poseAfter(e,t),this.wheels={left:e.wheelsFrom.left+e.left*t,right:e.wheelsFrom.right+e.right*t};let n=this.carried;n&&Object.assign(n,this.carriedPose(this.pose,n));let s=this.trail[this.trail.length-1];Math.hypot(this.pose.x-s.x,this.pose.y-s.y)>=1&&this.trail.push({x:this.pose.x,y:this.pose.y,z:this.elev||0})}step(e=br){this.time+=e,this.dyn?.step(e,this),this.stepFork(e);let t=this.motion;if(!t)return;let n=t.t,s=Math.min(n+e,t.duration);if(this.hits(this.poseAfter(t,s))){let r=n,a=s;for(let o=0;o<14;o++){let l=(r+a)/2;this.hits(this.poseAfter(t,l))?a=l:r=l}this.applyMotion(t,r),t.bumped=!0,this.bumps++,this.lastBump={time:this.time,x:this.pose.x,y:this.pose.y},this.finishMotion(),this.updateLevel();return}this.applyMotion(t,s),s>=t.duration&&this.finishMotion(),this.updateLevel()}updateLevel(){this.world.surfaceAt&&(this.level=this.world.surfaceAt(this.pose.x,this.pose.y,this.elev),this.elev=this.level.elev)}stepFork(e){let t=this.fork;if(!t||!t.move)return;let n=Ht.speed*e;Math.abs(t.target-t.height)<=n?(t.height=t.target,this.finishFork()):t.height+=Math.sign(t.target-t.height)*n}robotShapes(e){let{f:t}=Qt(e.heading),n=r=>({x:e.x+t.x*r,y:e.y+t.y*r}),s=[{...e,hw:Oe.halfWidth,hl:Oe.halfLength,kind:"body"}];if(this.fork){let r=(Ht.tineStart+Ht.tineEnd)/2;s.push({...n(r),heading:e.heading,hw:Ht.halfWidth,hl:(Ht.tineEnd-Ht.tineStart)/2,kind:"fork"});let a=this.carried;a&&s.push({...this.carriedPose(e,a),hw:Ts,hl:Ts,kind:"pallet"})}return s}floorPallets(){return this.pallets.filter(e=>!e.carried).map(e=>({x:e.x,y:e.y,heading:e.heading,hw:Ts,hl:Ts}))}obstacles(){return[...this.walls,...this.dyn?this.dyn.obstacles():[]]}hits(e){let t=this.floorPallets(),n=this.obstacles(),s=this.fork&&this.fork.height>1;return this.robotShapes(e).some(r=>n.some(a=>wn(r,a))?!0:r.kind=="fork"&&!s?!1:t.some(a=>wn(r,a)))}colorName(){let{f:e}=Qt(this.pose.heading),t=this.pose.x+e.x*Oe.colorSensorAhead,n=this.pose.y+e.y*Oe.colorSensorAhead;return this.world.colorAt?this.world.colorAt(t,n,this.dyn,this.elev):this.world.zoneAt(t,n)||"White"}distance(){let{f:e}=Qt(this.pose.heading),t=this.pose.x+e.x*Oe.sonarAhead,n=this.pose.y+e.y*Oe.sonarAhead,s=Oe.sonarMax;for(let r of[...this.obstacles(),...this.floorPallets()]){let a=oc(t,n,e.x,e.y,r);a!=null&&a<s&&(s=a)}return Math.round(s*10)/10}gyro(){return Math.round((this.pose.heading-this.gyroZero)/ac)}resetGyro(){this.gyroZero=this.pose.heading}touchPressed(){let{f:e}=Qt(this.pose.heading),t={...this.pose,x:this.pose.x+e.x*.5,y:this.pose.y+e.y*.5};return this.hits(t)}};function Qt(i){return{f:{x:Math.sin(i),y:Math.cos(i)},r:{x:Math.cos(i),y:-Math.sin(i)}}}function Wf(i){return{x:(i.minX+i.maxX)/2,y:(i.minY+i.maxY)/2,heading:0,hw:(i.maxX-i.minX)/2,hl:(i.maxY-i.minY)/2}}function wn(i,e){let t=Qt(i.heading),n=Qt(e.heading),s=e.x-i.x,r=e.y-i.y;for(let a of[t.r,t.f,n.r,n.f]){let o=i.hw*Math.abs(t.r.x*a.x+t.r.y*a.y)+i.hl*Math.abs(t.f.x*a.x+t.f.y*a.y),l=e.hw*Math.abs(n.r.x*a.x+n.r.y*a.y)+e.hl*Math.abs(n.f.x*a.x+n.f.y*a.y);if(Math.abs(s*a.x+r*a.y)>=o+l-1e-9)return!1}return!0}function oc(i,e,t,n,s){let{r,f:a}=Qt(s.heading),o=i-s.x,l=e-s.y,c=[[o*r.x+l*r.y,t*r.x+n*r.y,s.hw],[o*a.x+l*a.y,t*a.x+n*a.y,s.hl]],h=-1/0,u=1/0;for(let[d,p,m]of c)if(Math.abs(p)<1e-12){if(d<-m||d>m)return null}else{let _=(-m-d)/p,f=(m-d)/p;_>f&&([_,f]=[f,_]),h=Math.max(h,_),u=Math.min(u,f)}return u<Math.max(h,0)?null:Math.max(h,0)}var Xf=3;function rd(i,e,t={}){let n=e.steps,s=e.judge,r=e.maxMinor??Xf,a,o=()=>({lastTime:0,bumps:0,...s.fresh()}),l={stepIndex:0,stepTimes:[],faults:[],finished:!1,passed:!1,finishedAt:null,maxMinor:r,reset(){Object.assign(this,{stepIndex:0,stepTimes:[],faults:[],finished:!1,passed:!1,finishedAt:null}),a=o(),t.onChange?.(this)},snapshot(){return{data:jf(this),mem:structuredClone(a)}},restore(c){Object.assign(this,structuredClone(c.data)),a=structuredClone(c.mem),t.onChange?.(this)},counts(){let c=this.faults.filter(h=>h.critical).length;return{critical:c,minor:this.faults.length-c}},penalty(){return this.faults.reduce((c,h)=>c+(h.penalty||0),0)},status(c){return s.status?.(this,a,c)||""},result(){return s.result?.(this,a)||{}},say(c,h){s.say?.(c,h,a)},sound(){s.sound?.(a)},update(c){let h=c.time-a.lastTime;a.lastTime=c.time;let u=c.pose,{f:d,r:p}=Qt(u.heading),m=c.motion,_={sim:c,mem:a,dt:h,world:e,tracker:this,pose:u,f:d,r:p,front:{x:u.x+d.x*Oe.halfLength,y:u.y+d.y*Oe.halfLength},sensor:{x:u.x+d.x*Oe.colorSensorAhead,y:u.y+d.y*Oe.colorSensorAhead},corners:[[1,1],[1,-1],[-1,1],[-1,-1]].map(([g,y])=>({x:u.x+d.x*Oe.halfLength*g+p.x*Oe.halfWidth*y,y:u.y+d.y*Oe.halfLength*g+p.y*Oe.halfWidth*y})),moving:!!m&&(m.left!=0||m.right!=0),speed:m?Math.max(Math.abs(m.left),Math.abs(m.right))/Oe.maxWheelSpeed*100:0,bumped:c.bumps>a.bumps,step:n[Math.min(this.stepIndex,n.length-1)],fault:(g,y,v,x={})=>{let S={type:g,critical:y,text:v,time:Math.round(c.time*10)/10,x:Math.round(u.x),y:Math.round(u.y),z:Math.round(c.elev||0),step:n[Math.min(this.stepIndex,n.length-1)].id,...x};this.faults.push(S),t.onFault?.(S),t.onChange?.(this)}};if(this.finished)return;s.check(_),a.bumps=c.bumps;let f=n[this.stepIndex];if(f)if(s.done(f,_))if(this.stepTimes.push(Math.round(c.time*10)/10),this.stepIndex++,this.stepIndex==n.length){let{critical:g,minor:y}=this.counts();this.finished=!0,this.finishedAt=c.time,this.passed=g==0&&y<=r&&(s.pass?.(this,a)??!0),t.onChange?.(this),t.onFinish?.(this)}else t.onChange?.(this);else s.status&&t.onTick?.(this)},chips(){return n.map((c,h)=>({color:h<this.stepIndex?"Green":"White",label:c.title,done:h<this.stepIndex}))}};return a=o(),l}var jf=i=>structuredClone(Object.fromEntries(Object.entries(i).filter(([,e])=>typeof e!="function"))),It=(i,e,t,n)=>({minX:i,minY:e,maxX:t,maxY:n}),En=(i,e,t)=>i>=t.minX&&i<=t.maxX&&e>=t.minY&&e<=t.maxY;function Ua(i){let e=i>>>0;return()=>{let t=e+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}var cc=40/Math.PI,Cs=40,kn=30,ci={x:-450,y:-300,heading:90},es=-250,oi=3,ad=30,Yf=3,Bn=4*cc,hc=7*cc,uc=9*cc,od=Math.SQRT1_2,qf=4*Bn*od+2*40*od+60,dc=700,pc=250,mc=80,fc=100,gc=dc+hc-2*Bn-fc-qf-uc,cd=hc+pc-mc-2*Bn-uc,hd=[{id:"straight",s:dc},{id:"t1",turn:-90,r:hc},{s:pc},{id:"hairpin",turn:-180,r:Bn},{s:mc},{id:"t3",turn:90,r:Bn},{s:fc},{id:"chicane",turn:45,r:Bn},{s:40},{turn:-45,r:Bn},{s:60},{turn:-45,r:Bn},{s:40},{turn:45,r:Bn},{id:"west",s:gc},{id:"t4",turn:-90,r:uc},{s:cd},{id:"t5",turn:-90,r:Bn}];function $f(i,e,t=4){let n=i.x,s=i.y,r=i.heading*Math.PI/180,a=[{x:n,y:s,h:r,s:0}],o=0;for(let l of e)if(l.s!=null){let c=Math.max(1,Math.ceil(l.s/t)),h=n,u=s;for(let d=1;d<=c;d++){let p=l.s*d/c;a.push({x:h+Math.sin(r)*p,y:u+Math.cos(r)*p,h:r,s:o+p})}n=h+Math.sin(r)*l.s,s=u+Math.cos(r)*l.s,o+=l.s}else{let c=Math.sign(l.turn),h=Math.abs(l.turn)*Math.PI/180*l.r,u=Math.max(2,Math.ceil(h/t)),d=n,p=s,m=r;for(let _=1;_<=u;_++){let f=h*_/u,g=m+c*f/l.r;a.push({x:d-c*l.r*(Math.cos(g)-Math.cos(m)),y:p+c*l.r*(Math.sin(g)-Math.sin(m)),h:g,s:o+f})}r=m+c*h/l.r,n=a[a.length-1].x,s=a[a.length-1].y,o+=h}return a}var Tn=$f(ci,hd),As=Tn[Tn.length-1].s,li=-400,ud=[{x:-150,y:ci.y},{x:-50,y:li}],dd=[{x:-50,y:li},{x:250,y:li}],pd=It(262,li-40,274,li+40),Rs={grid:It(-462,ci.y-16,-428,ci.y+16),pit:It(-40,li-kn+1,250,li+kn-1),box:It(140,li-kn+2,200,li+kn-2)},Oa=i=>{let e=0;for(let t of hd)if(e+=t.s??Math.abs(t.turn)*Math.PI/180*t.r,t.id==i)return e;return e},Fa=i=>Tn.find(e=>e.s>=i)||Tn[Tn.length-1],Ba=[Fa(Oa("t1")+60),Fa(Oa("hairpin")+40),Fa(Oa("west")-gc+100),Fa(Oa("t4")+20)].map(i=>({x:i.x,y:i.y})),Zf=50,Kf=(i,e,t)=>Math.hypot(i-t.x,e-t.y)<=Zf;function _c(i,e,t=!1){let s=new Map,r=[];for(let a=1;a<i.length;a++)r.push([i[a-1],i[a]]);return t&&r.push([i[i.length-1],i[0]]),r.forEach(([a,o],l)=>{let c=Math.floor((Math.min(a.x,o.x)-e)/50),h=Math.floor((Math.max(a.x,o.x)+e)/50),u=Math.floor((Math.min(a.y,o.y)-e)/50),d=Math.floor((Math.max(a.y,o.y)+e)/50);for(let p=c;p<=h;p++)for(let m=u;m<=d;m++){let _=p*10007+m;s.has(_)||s.set(_,[]),s.get(_).push(l)}}),(a,o)=>{let l=s.get(Math.floor(a/50)*10007+Math.floor(o/50));if(!l)return 1/0;let c=1/0;for(let h of l){let[u,d]=r[h],p=d.x-u.x,m=d.y-u.y,_=Math.max(0,Math.min(1,((a-u.x)*p+(o-u.y)*m)/(p*p+m*m||1))),f=Math.hypot(a-(u.x+_*p),o-(u.y+_*m));f<c&&(c=f)}return c}}var md=_c(Tn,Cs+30,!0),fd=_c(ud,kn+30),Jf=_c(dd,kn+30),Sr=(i,e,t=0)=>md(i,e)<=Cs+t||fd(i,e)<=kn+t||Jf(i,e)<=kn+t&&i<=pd.minX,Qf=(i,e)=>{let t=md(i,e);return Math.abs(t-Cs)<=1&&fd(i,e)>kn||i>es-2&&i<es+2&&Math.abs(e-ci.y)<Cs},eg=[{id:"lights",title:"Lights out",goal:"Wait on the red grid box. When the lights go out (the box turns green), go! Cross the start line."},{id:"turn1",title:"Turn 1",goal:"Down the main straight, then sweep left through Turn 1. Smooth curves are faster than spins."},{id:"hairpin",title:"Hairpin",goal:"Up the back straight and round the 180\xB0 hairpin."},{id:"chicane",title:"Chicane",goal:"Turn 3, then flick right-left-left-right through the chicane. Don\u2019t cut it!"},{id:"lap1",title:"Lap 1",goal:"The big Turn 4, the tight Turn 5, then cross the line to finish lap 1."},{id:"laps",title:"Laps 2 & 3",goal:"Two more laps, exactly the same. Can you use a loop instead of copying?"},{id:"pit",title:"Pit stop",goal:"After the chequered flag, turn into the pit lane. 30% max on the yellow. Stop in the blue box for 3 seconds."}],lc=class{constructor(e,t){let n=Ua(e||1);this.seed=e,this.time=0,this.lightsOutAt=4.5+n()*3.5,this.rivalSpeed=oi*As/t}step(e){this.time+=e}lightsOn(e=this.time){return e>=this.lightsOutAt?0:Math.min(5,Math.floor(e/.8))}out(e=this.time){return e>=this.lightsOutAt}rival(e=this.time){if(e<this.lightsOutAt)return{s:0,lap:0,done:!1};let t=Math.min(oi*As+(es-ci.x),(e-this.lightsOutAt)*this.rivalSpeed);return{s:t%As,lap:Math.floor(t/As),done:t>=oi*As+(es-ci.x)}}snapshot(){return{time:this.time}}restore(e){this.time=e.time}obstacles(){return[]}},wr={gold:195,silver:215},tg={fresh:()=>({started:!1,jump:!1,crossed:0,laps:0,gate:0,lapStart:null,lapTimes:[],raceTime:null,offTrack:!1,limitsOut:!1,lastLimits:-9,prevFrontX:null,inPit:!1,pitFast:!1,fastFor:0,boxStill:0}),check(i){let{sim:e,mem:t,front:n,corners:s,pose:r,dt:a,moving:o,speed:l}=i,c=e.dyn;!c.out()&&o&&!t.jump&&(t.jump=!0,i.fault("jump",!0,"Jump start! Wait for the lights to go out")),i.bumped&&i.fault("crash",!0,"Crashed into the pit wall");let h=!Sr(r.x,r.y);h&&!t.offTrack&&i.fault("offtrack",!0,"Off the track!"),t.offTrack=h;let u=!h&&s.some(m=>!Sr(m.x,m.y,1));u&&!t.limitsOut&&e.time-t.lastLimits>1&&(t.lastLimits=e.time,i.fault("limits",!1,"Track limits: wheels over the white line (+2 s)",{penalty:2})),t.limitsOut=u,t.crossed>0&&t.gate<Ba.length&&Kf(r.x,r.y,Ba[t.gate])&&t.gate++,t.prevFrontX!=null&&t.prevFrontX<es&&n.x>=es&&Math.abs(n.y-ci.y)<Cs+5&&(t.crossed==0?(t.crossed=1,t.lapStart=c.lightsOutAt):t.gate==Ba.length&&t.laps<oi&&(t.laps++,t.lapTimes.push(Math.round((e.time-t.lapStart)*10)/10),t.lapStart=e.time,t.laps==oi&&(t.raceTime=Math.round((e.time-c.lightsOutAt)*10)/10)),t.gate=0),t.prevFrontX=n.x,En(i.sensor.x,i.sensor.y,Rs.pit)?(t.fastFor=l>ad+.5?t.fastFor+a:0,t.fastFor>.15&&!t.pitFast&&(t.pitFast=!0,i.fault("pitspeed",!1,`Speeding in the pit lane: ${ad}% max (+5 s)`,{penalty:5}))):(t.pitFast=!1,t.fastFor=0);let p=!o&&En(r.x,r.y,Rs.box);t.boxStill=p&&t.laps>=oi?t.boxStill+a:0},done(i,{mem:e}){switch(i.id){case"lights":return e.crossed>0;case"turn1":return e.laps>0||e.gate>=1;case"hairpin":return e.laps>0||e.gate>=2;case"chicane":return e.laps>0||e.gate>=3;case"lap1":return e.laps>=1;case"laps":return e.laps>=oi;case"pit":return e.boxStill>=Yf}return!1},status(i,e,t){let n=t.dyn;if(!n.out())return`<span class="race-clock">\u{1F534} ${"\u25CF".repeat(n.lightsOn())}${"\u25CB".repeat(5-n.lightsOn())} Lights\u2026</span>`;let s=e.raceTime??t.time-n.lightsOutAt,r=Math.min(oi,e.laps+1),a=i.penalty();return`<span class="race-clock">\u23F1 ${s.toFixed(1)} s${a?` <em>+${a} s</em>`:""} \xB7 ${e.raceTime!=null?"\u{1F3C1} Finished":`Lap ${r}/${oi}`}</span>`},result(i,e){if(e.raceTime==null)return{raceTime:null,lapTimes:e.lapTimes,medal:null};let t=Math.round((e.raceTime+i.penalty())*10)/10,n=!i.passed&&i.finished?null:t<=wr.gold?"gold":t<=wr.silver?"silver":"bronze";return{raceTime:e.raceTime,penalty:i.penalty(),total:t,lapTimes:e.lapTimes,medal:n,targets:wr}}};function gd(){return{type:"grandprix",width:1e3,height:620,center:{x:-95,y:-175},viewFit:1,start:{...ci},walls:[{...pd,kind:"wall"}],zones:[],steps:eg,judge:tg,maxMinor:5,centre:Tn,lapLength:As,trackHalf:Cs,pitHalf:kn,pitEntry:ud,pitLane:dd,pads:Rs,gates:Ba,finishX:es,medals:wr,reference:ng,demoSeed:3,oops:{offtrack:i=>["Off the track!",["turn1","hairpin","chicane","lap1","laps"].includes(i.step)?"Turning too tight or too wide? Change the gap between the left and right speeds. Turning too early or too late? Change the cm before the bend.":"Check the distance (cm) and the turn before this point."],jump:()=>["Jump start!","You moved before the lights went out. Wait until the colour sensor sees Green."],crash:()=>["Crash!","Slow down in the pit lane and stop on the blue box, before the wall."]},onRoad:(i,e)=>Sr(i,e),surfaceAt:(i,e,t=0)=>({ok:Sr(i,e),elev:0}),colorAt(i,e,t){return En(i,e,Rs.grid)?t&&t.out()?"Green":"Red":En(i,e,Rs.box)?"Blue":En(i,e,Rs.pit)?"Yellow":Qf(i,e)?"White":Sr(i,e)?"Black":"Green"},zoneAt:()=>null,createDynamic:i=>new lc(i,wr.gold),rivalAt(i){let e=0,t=Tn.length-1;for(;t-e>1;){let a=e+t>>1;Tn[a].s<=i?e=a:t=a}let n=Tn[e],s=Tn[t],r=(i-n.s)/(s.s-n.s||1);return{x:n.x+(s.x-n.x)*r,y:n.y+(s.y-n.y)*r,h:n.h+(s.h-n.h)*r}}}}var ld=i=>Math.round(i*10)/10,ng=`
// 1 Lights out: wait on the grid until the box turns green
while (!R.colorIs('Green')) { await R.tick(); }
// 2-6 Three laps, all the same
for (let lap = 0; lap < 3; lap++) {
  await R.tankFor(100, 100, ${dc}, 'CM');       // main straight
  await R.tankFor(75, 100, 160, 'CM');          // Turn 1 sweeper
  await R.tankFor(100, 100, ${pc}, 'CM');       // back straight
  await R.tankFor(60, 100, 200, 'CM');          // hairpin
  await R.tankFor(100, 100, ${mc}, 'CM');
  await R.tankFor(100, 60, 100, 'CM');          // Turn 3 (right)
  await R.tankFor(100, 100, ${fc}, 'CM');
  await R.tankFor(100, 60, 50, 'CM');           // chicane: right
  await R.tankFor(100, 100, 40, 'CM');
  await R.tankFor(60, 100, 50, 'CM');           //          left
  await R.tankFor(100, 100, 60, 'CM');
  await R.tankFor(60, 100, 50, 'CM');           //          left
  await R.tankFor(100, 100, 40, 'CM');
  await R.tankFor(100, 60, 50, 'CM');           //          right
  await R.tankFor(100, 100, ${ld(gc)}, 'CM');
  await R.tankFor(80, 100, 200, 'CM');          // Turn 4 big bend
  await R.tankFor(100, 100, ${ld(cd)}, 'CM');
  await R.tankFor(60, 100, 100, 'CM');          // Turn 5
}
// 7 Chequered flag, then into the pit lane and stop in the box
await R.tankFor(100, 100, 300, 'CM');
await R.tankFor(50, -50, 10, 'CM');             // spin right 45\xB0
await R.tankFor(50, 50, 141.4, 'CM');
await R.tankFor(-50, 50, 10, 'CM');             // spin left 45\xB0
R.tank(30, 30);
while (!R.colorIs('Blue')) { await R.tick(); }
await R.tankFor(30, 30, 18, 'CM');
R.stop();
await R.sleep(3.5);
`;var ka=40,ig=4,_d=50,vc=20,xc={dock:It(0,0,200,80),corridor:It(70,80,130,200),plates:It(0,200,240,360),hall:It(0,360,480,440),vault:It(80,440,320,580),escape:It(320,456,480,564)},sg=[[0,0,200,0],[0,0,0,80],[200,0,200,80],[0,80,70,80],[130,80,200,80],[70,80,70,200],[130,80,130,200],[0,200,70,200],[130,200,240,200],[0,200,0,360],[240,200,240,360],[0,360,150,360],[210,360,240,360],[240,360,480,360],[0,360,0,440],[480,360,480,440],[0,440,150,440],[210,440,480,440],[80,440,80,580],[80,580,320,580],[320,440,320,456],[320,564,320,580],[320,456,480,456],[320,564,480,564],[480,456,480,564]],Ha=ig/2,rg=sg.map(([i,e,t,n])=>({...It(Math.min(i,t)-Ha,Math.min(e,n)-Ha,Math.max(i,t)+Ha,Math.max(e,n)+Ha),kind:"wall"})),Er=150,yy=It(70,Er-1,130,Er+1),yd=It(72,112,128,148),vd=["RR.R.R","RR.R.R",".R...R","RR.RRR"],bc=[];vd.forEach((i,e)=>[...i].forEach((t,n)=>{let s=vd.length-1-e;bc.push({c:n,r:s,trap:t=="R",...It(n*ka,200+s*ka,(n+1)*ka,200+(s+1)*ka)})}));var Md=(i,e)=>bc.find(t=>i>=t.minX&&i<t.maxX&&e>=t.minY&&e<t.maxY),zt={y:400,minX:30,maxX:450,speed:24,hw:12,hl:14,sees:70},yc=20,xd=It(422,460,476,560),ag=It(70,4,130,60),bd=[{id:"laser",title:"Laser gate",goal:"Drive up to the laser gate. The floor pad is red while the lasers are on. Get through while they are off."},{id:"plates",title:"Pressure plates",goal:"Cross the gallery on the white tiles only. Red tiles set off the alarm. End up by the door on the far side."},{id:"guard",title:"Guard patrol",goal:"A guard robot patrols the hallway. Wait for it to pass, then slip across into the vault."},{id:"diamond",title:"The diamond",goal:"Drive up to the glass case gently. Stop the moment the touch sensor is pressed, and hold still for 1 second."},{id:"escape",title:"Escape!",goal:`Lockdown in ${vc} seconds! Out the side door and stop on the green EXIT.`}],Mc=class{constructor(e){let t=Ua(e||1);this.seed=e,this.time=0,this.laserOn=4+t()*2,this.laserOff=3.5,this.laserOffset=t()*(this.laserOn+this.laserOff),this.guard={x:zt.minX+t()*(zt.maxX-zt.minX),dir:t()<.5?-1:1},this.caseY=500+Math.round(t()*25),this.grabbed=!1,this.lockAt=null}lasersOn(e=this.time){return(e+this.laserOffset)%(this.laserOn+this.laserOff)<this.laserOn}step(e){this.time+=e;let t=this.guard;t.x+=t.dir*zt.speed*e,t.x>=zt.maxX&&(t.x=zt.maxX,t.dir=-1),t.x<=zt.minX&&(t.x=zt.minX,t.dir=1)}guardShape(){return{x:this.guard.x,y:zt.y,heading:this.guard.dir>0?Math.PI/2:-Math.PI/2,hw:zt.hw,hl:zt.hl,kind:"guard"}}guardView(){let e=this.guard;return{x:e.x+e.dir*(zt.hl+zt.sees/2),y:zt.y,heading:Math.PI/2,hw:22,hl:zt.sees/2}}caseShape(){return{x:180,y:this.caseY+yc,heading:0,hw:yc,hl:yc,kind:"case"}}obstacles(){return[this.guardShape(),this.caseShape()]}snapshot(){return{time:this.time,guard:{...this.guard},grabbed:this.grabbed,lockAt:this.lockAt}}restore(e){Object.assign(this,{time:e.time,guard:{...e.guard},grabbed:e.grabbed,lockAt:e.lockAt})}},og={fresh:()=>({laserIn:!1,plateOn:!1,seen:!1,noisy:!1,lastNoise:-9,touchStill:0,grabbedAt:null,locked:!1,lastWall:-9}),check(i){let{sim:e,mem:t,pose:n,dt:s,moving:r,speed:a}=i,o=e.dyn,l={x:n.x,y:n.y,heading:n.heading,hw:14,hl:10};if(i.bumped&&e.time-t.lastWall>1){t.lastWall=e.time;let p=wn({...l,hw:15,hl:11},o.caseShape()),m=wn({...l,hw:16,hl:12},o.guardShape());p?i.fault("smash",!0,"Smashed the glass case! Use the touch sensor to stop gently"):m?i.fault("caught",!0,"Bumped into the guard!"):i.fault("crash",!0,"Hit a wall: the vibration alarm went off")}let c=wn(l,{x:100,y:Er,heading:0,hw:30,hl:1});c&&o.lasersOn()&&!t.laserIn&&i.fault("laser",!0,"Tripped the laser beam!"),t.laserIn=c&&o.lasersOn();let u=!!Md(n.x,n.y)?.trap;u&&!t.plateOn&&i.fault("plate",!0,"Stepped on a pressure plate!"),t.plateOn=u;let d=wn(l,o.guardView())||wn(l,o.guardShape());if(d&&!t.seen&&i.fault("spotted",!0,"Spotted by the guard!"),t.seen=d,a>_d+.5&&r?(!t.noisy&&e.time-t.lastNoise>3&&(t.lastNoise=e.time,i.fault("noise",!1,`Too noisy: keep to ${_d}% or less`)),t.noisy=!0):t.noisy=!1,!o.grabbed){let p=e.touchPressed()&&wn({...l,hl:11},o.caseShape());t.touchStill=p&&!r?t.touchStill+s:0,t.touchStill>=1&&(o.grabbed=!0,o.lockAt=e.time+vc,t.grabbedAt=e.time)}o.lockAt!=null&&e.time>o.lockAt&&!t.locked&&i.tracker.stepIndex<bd.length&&(t.locked=!0,i.fault("locked",!0,`Locked in! Get out within ${vc} s of lifting the diamond`))},done(i,{sim:e,pose:t,moving:n}){switch(i.id){case"laser":return t.y>Er+25&&En(t.x,t.y,xc.corridor)||t.y>200;case"plates":return t.y>320&&t.x>160&&t.x<200;case"guard":return t.y>455&&En(t.x,t.y,xc.vault);case"diamond":return e.dyn.grabbed;case"escape":return!n&&t.x>320&&e.colorName()=="Green"}return!1},status(i,e,t){let n=t.dyn;if(n.lockAt!=null&&!i.finished){let s=Math.max(0,n.lockAt-t.time);return`<span class="race-clock ${s<6?"urgent":""}">\u{1F6A8} Lockdown in ${s.toFixed(1)} s</span>`}return i.finished?'<span class="race-clock">\u{1F48E} Diamond out!</span>':`<span class="race-clock">\u23F1 ${t.time.toFixed(1)} s \xB7 lasers ${n.lasersOn()?'<b class="c-red">ON</b>':'<b class="c-green">off</b>'}</span>`},result(i){let{minor:e}=i.counts(),t=e==0?3:e<=2?2:1;return{stars:t,time:i.finishedAt!=null?Math.round(i.finishedAt*10)/10:null,summary:`Security rating: ${t} star${t==1?"":"s"} (${e} noise warning${e==1?"":"s"})`}}};function Sd(){return{type:"heist",width:480,height:580,center:{x:165,y:320},viewFit:1.3,start:{x:100,y:30,heading:0},walls:rg,wallHeight:30,zones:[],steps:bd,judge:og,maxMinor:3,rooms:xc,plates:bc,laserPad:yd,laserY:Er,exitPad:xd,startPad:ag,guard:zt,reference:lg,demoSeed:4,colorAt(i,e,t){if(En(i,e,yd))return t&&!t.lasersOn()?"Green":"Red";if(En(i,e,xd))return"Green";let n=Md(i,e);return n&&n.trap?"Red":"White"},zoneAt:()=>null,createDynamic:i=>new Mc(i),oops:{laser:()=>["Laser alarm!","Stop as soon as the colour sensor reaches the pad. Wait until it\u2019s red, then until it\u2019s green, then go. (An old green can run out while you\u2019re in the beam.)"],plate:()=>["Pressure plate!","Count the tiles: each one is 40 cm. Keep the middle of the robot on white tiles, and turn on the spot."],spotted:()=>["Spotted!","Use the distance sensor to watch the doorway. Wait until the guard is in front of you, then until it has gone past."],caught:()=>["Caught!","Wait for the guard to pass before you cross the hallway."],smash:i=>["Smash!",i.step=="escape"?"Back away from the case before you turn: the corners of the robot swing out when it spins.":"Drive slowly and use \u201CWait until touch sensor is pressed\u201D, then stop."],crash:()=>["Bump!","Count the tiles (40 cm each) and check which way it turns."],locked:()=>["Locked in!","Once the diamond is lifted you have 20 seconds. Turn towards the side door and head for the green EXIT."]}}}var lg=`
// 1 Laser gate: drive up to the pad
R.tank(50, 50);
while (R.colorIs('White')) { await R.tick(); }
R.stop();
// wait for a fresh "off": red first, then green
while (!R.colorIs('Red')) { await R.tick(); }
while (!R.colorIs('Green')) { await R.tick(); }
// 2 Pressure plates: up to the 2nd row, right 2 tiles, then up to the far door
await R.tankFor(50, 50, 154, 'CM');
await R.spin('RIGHT', 90);
await R.moveCm('FWD', 80);
await R.spin('LEFT', 90);
await R.moveCm('FWD', 80);
// 3 Guard: wait until it is in front of the door, then until it has gone past
while (R.distance() > 100) { await R.tick(); }
while (R.distance() < 100) { await R.tick(); }
// 4 Diamond: creep forward until the touch sensor is pressed
R.tank(40, 40);
while (!R.touch()) { await R.tick(); }
R.stop();
await R.sleep(1.2);
// 5 Escape: back away from the case, turn right, out the side door, stop on green
await R.moveCm('BACK', 10);
await R.spin('RIGHT', 90);
R.tank(50, 50);
while (!R.colorIs('Green')) { await R.tick(); }
R.stop();
await R.sleep(1.5);
`;var Tr={Green:"#3fae49",Yellow:"#e8c22a",Red:"#d9443a",Blue:"#3b63c9",Black:"#3d4448",White:"#ffffff"};function za(i){if(i.type=="maze")return cg(i);if(i.type=="warehouse")return hg(i);if(i.type=="drive")return sd(i);if(i.type=="grandprix")return gd(i);if(i.type=="heist")return Sd(i);throw new Error("Unknown world type: "+i.type)}function wd({rows:i,columns:e,cell:t,wallThickness:n=2,wallHeight:s=15}){let r=e*t,a=i*t,o=-r/2,l=-a/2,c=n/2,h=[],u=[],d=(m,_,f,g)=>h.push({minX:Math.min(m,f)-c,maxX:Math.max(m,f)+c,minY:Math.min(_,g)-c,maxY:Math.max(_,g)+c});return d(o,l,o+r,l),d(o,l+a,o+r,l+a),d(o,l,o,l+a),d(o+r,l,o+r,l+a),{rows:i,columns:e,cell:t,width:r,height:a,left:o,bottom:l,wallHeight:s,wallThickness:n,walls:h,zones:u,addWall:d,cellCentre:(m,_)=>({x:o+t*_+t/2,y:l+t*m+t/2}),cellAt:(m,_)=>({r:Math.floor((_-l)/t),c:Math.floor((m-o)/t)}),addZone(m,_,f,g){u.push({name:m,r:_,c:f,kind:g,minX:o+t*f,maxX:o+t*(f+1),minY:l+t*_,maxY:l+t*(_+1)})},zoneAt(m,_){let f=u.find(g=>m>=g.minX&&m<g.maxX&&_>=g.minY&&_<g.maxY);return f?f.name:null}}}function cg(i){let{rows:e,columns:t,seed:n}=i,s=wd(i),r=$u(e,t,n),{left:a,bottom:o,cell:l}=s;return r.colWalls.forEach((c,h)=>c.forEach((u,d)=>{if(!u)return;let p=a+l*(d+1);s.addWall(p,o+l*h,p,o+l*(h+1))})),r.rowWalls.forEach((c,h)=>c.forEach((u,d)=>{if(!u)return;let p=o+l*(h+1);s.addWall(a+l*d,p,a+l*(d+1),p)})),s.addZone("Green",0,0,"start"),s.addZone("Yellow",0,t-1,"checkpoint"),s.addZone("Red",e-1,t-1,"checkpoint"),s.addZone("Blue",e-1,0,"checkpoint"),Object.assign(s,{type:"maze",maze:r,start:{...s.cellCentre(0,0),heading:0}})}function hg(i){let e=wd(i);e.addZone("Green",i.start.r,i.start.c,"start");for(let t of i.bays)e.addZone(t.color,t.r,t.c,"bay");return Object.assign(e,{type:"warehouse",robot:{fork:!0},start:{...e.cellCentre(i.start.r,i.start.c),heading:i.start.heading||0},pallets:i.pallets.map(t=>({color:t.color,...e.cellCentre(t.r,t.c)}))})}var Sc=Symbol("stop"),ug=Object.getPrototypeOf(async function(){}).constructor,Ed=50,dg={C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2};function pg(i){let e=/^([A-G])(#?)(\d)$/.exec(i)||[],t=(dg[e[1]]??0)+(e[2]?1:0)+((+e[3]||4)-4)*12;return Math.round(440*2**(t/12)*100)/100}var ts=class{constructor(e,t={}){this.sim=e,this.hooks=t,this.waiters=[],this.running=!1,this.stopped=!1,this.token=0,this.api=this.makeApi()}async run(e){let t=++this.token;this.running=!0,this.stopped=!1;let n={ok:!0};try{await new ug("R",e)(this.api)}catch(s){n=s===Sc?{ok:!0,stopped:!0}:{ok:!1,error:s}}return t!=this.token||(this.sim.stop(),this.running=!1,this.hooks.onHighlight?.(null),this.hooks.onEnd?.(n)),n}stop(){if(!this.running)return;this.stopped=!0;let e=this.waiters;this.waiters=[],e.forEach(t=>t.reject(Sc))}afterStep(){if(!this.waiters.length)return;let e=[];for(let t of this.waiters)t.ready()?t.resolve():e.push(t);this.waiters=e}wait(e){return new Promise((t,n)=>this.waiters.push({ready:e,resolve:t,reject:n}))}check(){if(this.stopped)throw Sc}makeApi(){let e=this.sim,t=l=>Number.isFinite(+l)?+l:0,n=l=>Math.max(-100,Math.min(100,t(l)))/100*Oe.maxWheelSpeed,s=async(l,c,h)=>{this.check();let u=e.drive(l,c,h);await this.wait(()=>u.done)},r=(l,c,h)=>{h<0&&(l=-l,c=-c,h=-h);let u=Math.max(Math.abs(l),Math.abs(c));return u==0||h==0?o.tick():s(l,c,h/u)},a=async l=>{this.check();let c=Math.max(0,Math.min(Ht.top,l));e.fork&&c!=e.fork.height&&this.hooks.onFork?.(c>e.fork.height?"up":"down");let h=e.moveFork(l);await this.wait(()=>h.done)},o={hl:l=>{this.check(),this.hooks.onHighlight?.(l)},tick:async()=>{this.check();let l=e.time;await this.wait(()=>e.time>l)},sleep:async l=>{this.check();let c=e.time+Math.max(0,t(l))-1e-9;await this.wait(()=>e.time>=c)},moveCm:(l,c)=>{let h=n(Ed)*(l=="BACK"?-1:1);return r(h,h,t(c)/Oe.wheelCircumference*360)},spin:(l,c)=>{let h=n(Ed)*(l=="LEFT"?-1:1);return r(h,-h,t(c)*2)},tankFor:(l,c,h,u)=>{let d=n(l),p=n(c),m=t(h);if(u=="SECONDS")return s(d,p,Math.max(0,m));let _=u=="CM"?m/Oe.wheelCircumference*360:u=="ROTATIONS"?m*360:m;return r(d,p,_)},tank:(l,c)=>{this.check(),e.drive(n(l),n(c))},stop:()=>{this.check(),e.stop()},forkUp:()=>a(Ht.top),forkDown:()=>a(0),colorName:()=>e.colorName(),colorIs:l=>e.colorName()==l,distance:()=>e.distance(),gyro:()=>e.gyro(),resetGyro:()=>e.resetGyro(),touch:()=>e.touchPressed(),say:l=>{this.check(),e.speech=l==null?"":String(l),this.hooks.onSay?.(e.speech)},tone:async(l,c)=>{this.check();let h=Math.max(0,Math.min(10,t(c)));this.hooks.onTone?.(Math.max(20,Math.min(1e4,t(l))),h),await o.sleep(h)},note:(l,c)=>o.tone(pg(l),c),beep:()=>o.tone(880,.25),safetySound:async()=>{await o.tone(1200,.2),await o.sleep(.1),await o.tone(1200,.2)}};return o}};async function Td(i){for(let e=0;e<5e3&&i.running&&i.waiters.length==0;e++)await null;i.running&&i.waiters.length==0&&await new Promise(e=>setTimeout(e,0))}async function Ga(i,e,t){i.step(br),t?.(),e.afterStep(),e.waiters.length==0&&await Td(e)}var Va=1.5;async function Ad(i,e,t,{maxSeconds:n=600,afterStep:s,watchAfter:r=0}={}){let a=e.run(t);for(await Td(e);e.running&&i.time<n;)await Ga(i,e,s);let o=e.running;o&&e.stop();let l=await a,c=i.time;if(!o)for(let h=Math.round(r/br);h>0;h--)i.step(br),s?.();return{...l,timedOut:o,endedAt:c}}var vo="180",Bi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ki={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ap=0,ch=1,op=2;var hh=1,ol=2,$n=3,ir=0,cn=1,Tt=2,Hi=0,ma=1,uh=2,dh=3,ph=4,lp=5,sr=100,cp=101,hp=102,up=103,dp=104,pp=200,mp=201,fp=202,gp=203,_p=204,yp=205,vp=206,xp=207,Mp=208,bp=209,Sp=210,wp=211,Ep=212,Tp=213,Ap=214,ll=0,cl=1,hl=2,fa=3,ul=4,dl=5,pl=6,ml=7,Rp=0,Cp=1,Pp=2,xi=0,Ip=1,Lp=2,Dp=3,Np=4,Up=5,Op=6,Fp=7;var mh=300,rr=301,ps=302,fl=303,gl=304,ga=306,xo=1e3,Xs=1001,Mo=1002,Vn=1003,Bp=1004;var _a=1005;var Wn=1006,_l=1007;var ms=1008;var Zn=1009,fh=1010,gh=1011,ar=1012,yl=1013,fs=1014,Ln=1015,or=1016,vl=1017,xl=1018,lr=1020,_h=35902,yh=35899,kp=1021,Hp=1022,Dn=1023,ya=1026,va=1027,Ml=1028,bl=1029,zp=1030,vh=1031;var xh=1033,Sl=33776,wl=33777,El=33778,Tl=33779,Mh=35840,bh=35841,Sh=35842,wh=35843,Eh=36196,Th=37492,Ah=37496,Rh=37808,Ch=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,Nh=37814,Uh=37815,Oh=37816,Fh=37817,Bh=37818,kh=37819,Hh=37820,zh=37821,Gh=36492,Vh=36494,Wh=36495,Xh=36283,jh=36284,Yh=36285,qh=36286;var Br=2300,bo=2301,yo=2302,Jc=2400,Qc=2401,eh=2402;var Gp=3201;var Vp=0,Wp=1,gs="",Kt="srgb",os="srgb-linear",kr="linear",at="srgb";var as=7680;var Xp=512,jp=513,Yp=514,$h=515,qp=516,$p=517,Zp=518,Kp=519,th=35044;var Zh="300 es",_i=2e3,Hr=2001;var Xn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rd=1234567,Vs=Math.PI/180,js=180/Math.PI;function _s(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Gt[255&i]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[255&e]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[63&t|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[255&n]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ue(i,e,t){return Math.max(e,Math.min(t,i))}function nh(i,e){return(i%e+e)%e}function Ur(i,e,t){return(1-t)*i+t*e}function Gs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(4294967295*i);case Uint16Array:return Math.round(65535*i);case Uint8Array:return Math.round(255*i);case Int32Array:return Math.round(2147483647*i);case Int16Array:return Math.round(32767*i);case Int8Array:return Math.round(127*i);default:throw new Error("Invalid component type.")}}var cr={DEG2RAD:Vs,RAD2DEG:js,generateUUID:_s,clamp:Ue,euclideanModulo:nh,mapLinear:function(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)},inverseLerp:function(i,e,t){return i!==e?(t-i)/(e-i):0},lerp:Ur,damp:function(i,e,t,n){return Ur(i,e,1-Math.exp(-t*n))},pingpong:function(i,e=1){return e-Math.abs(nh(i,2*e)-e)},smoothstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)},smootherstep:function(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)},randInt:function(i,e){return i+Math.floor(Math.random()*(e-i+1))},randFloat:function(i,e){return i+Math.random()*(e-i)},randFloatSpread:function(i){return i*(.5-Math.random())},seededRandom:function(i){i!==void 0&&(Rd=i);let e=Rd+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(i){return i*Vs},radToDeg:function(i){return i*js},isPowerOfTwo:function(i){return!(i&i-1)&&i!==0},ceilPowerOfTwo:function(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))},floorPowerOfTwo:function(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))},setQuaternionFromProperEuler:function(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),m=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}},normalize:Zt,denormalize:Gs},ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ue(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(o===0)return e[t+0]=l,e[t+1]=c,e[t+2]=h,void(e[t+3]=u);if(o===1)return e[t+0]=d,e[t+1]=p,e[t+2]=m,void(e[t+3]=_);if(u!==_||l!==d||c!==p||h!==m){let f=1-o,g=l*d+c*p+h*m+u*_,y=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let S=Math.sqrt(v),b=Math.atan2(S,g*y);f=Math.sin(f*b)/S,o=Math.sin(o*b)/S}let x=o*y;if(l=l*f+d*x,c=c*f+p*x,h=h*f+m*x,u=u*f+_*x,f===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ue(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this.z=Ue(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this.z=Ue(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wc.copy(this).projectOnVector(e),this.sub(wc)}reflect(e){return this.sub(wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ue(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new A,Cd=new en,Ne=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],_=s[0],f=s[3],g=s[6],y=s[1],v=s[4],x=s[7],S=s[2],b=s[5],C=s[8];return r[0]=a*_+o*y+l*S,r[3]=a*f+o*v+l*b,r[6]=a*g+o*x+l*C,r[1]=c*_+h*y+u*S,r[4]=c*f+h*v+u*b,r[7]=c*g+h*x+u*C,r[2]=d*_+p*y+m*S,r[5]=d*f+p*v+m*b,r[8]=d*g+p*x+m*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=t*u+n*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ec.makeScale(e,t)),this}rotate(e){return this.premultiply(Ec.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ec=new Ne;function Kh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){let i=zr("canvas");return i.style.display="block",i}var Pd={};function Ys(i){i in Pd||(Pd[i]=!0,console.warn(i))}function Qp(i,e,t){return new Promise(function(n,s){setTimeout(function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var Id=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ld=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){let i={enabled:!0,workingColorSpace:os,spaces:{},convert:function(s,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer===at&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[os]:{primaries:e,whitePoint:n,transfer:kr,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:n,transfer:at,toXYZ:Id,fromXYZ:Ld,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),i}var qe=mg();function gi(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Ws(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Ps,So=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ps===void 0&&(Ps=zr("canvas")),Ps.width=e.width,Ps.height=e.height;let s=Ps.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ps}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=255*gi(r[a]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*gi(t[n]/255)):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fg=0,qs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Tc(s[a].image)):r.push(Tc(s[a]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?So.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gg=0,Ac=new A,Jt=class i extends Xn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=_s(),this.name="",this.source=new qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n:console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xo:e.x=e.x-Math.floor(e.x);break;case Xs:e.x=e.x<0?0:1;break;case Mo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case xo:e.y=e.y-Math.floor(e.y);break;case Xs:e.y=e.y<0?0:1;break;case Mo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Jt.DEFAULT_IMAGE=null,Jt.DEFAULT_MAPPING=mh,Jt.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],_=l[2],f=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+f)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,x=(p+1)/2,S=(g+1)/2,b=(h+d)/4,C=(u+_)/4,L=(m+f)/4;return v>x&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=b/n,r=C/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=b/s,r=L/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=C/r,s=L/r),this.set(n,s,r,t),this}let y=Math.sqrt((f-m)*(f-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(f-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ue(this.x,e.x,t.x),this.y=Ue(this.y,e.y,t.y),this.z=Ue(this.z,e.z,t.z),this.w=Ue(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ue(this.x,e,t),this.y=Ue(this.y,e,t),this.z=Ue(this.z,e,t),this.w=Ue(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},wo=class extends Xn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Jt(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gr=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends Jt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Xs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Xa.subVectors(this.max,Ar),Is.subVectors(e.a,Ar),Ls.subVectors(e.b,Ar),Ds.subVectors(e.c,Ar),Ai.subVectors(Ls,Is),Ri.subVectors(Ds,Ls),ns.subVectors(Is,Ds);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-ns.z,ns.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,ns.z,0,-ns.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-ns.y,ns.x,0];return!!Rc(t,Is,Ls,Ds,Xa)&&(t=[1,0,0,0,1,0,0,0,1],!!Rc(t,Is,Ls,Ds,Xa)&&(ja.crossVectors(Ai,Ri),t=[ja.x,ja.y,ja.z],Rc(t,Is,Ls,Ds,Xa)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(An).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new A,new A,new A,new A,new A,new A,new A,new A],An=new A,Wa=new _n,Is=new A,Ls=new A,Ds=new A,Ai=new A,Ri=new A,ns=new A,Ar=new A,Xa=new A,ja=new A,is=new A;function Rc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=e.dot(is),c=t.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var _g=new _n,Rr=new A,Cc=new A,yn=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_g.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(Cc)),this.expandByPoint(Rr.copy(e.center).sub(Cc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ui=new A,Pc=new A,Ya=new A,Ci=new A,Ic=new A,qa=new A,Lc=new A,yi=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pc.copy(e).add(t).multiplyScalar(.5),Ya.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(Pc);let r=.5*e.distanceTo(t),a=-this.direction.dot(Ya),o=Ci.dot(this.direction),l=-Ci.dot(Ya),c=Ci.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pc).addScaledVector(Ya,d),p}intersectSphere(e,t){ui.subVectors(e.center,this.origin);let n=ui.dot(this.direction),s=ui.dot(ui)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s?null:((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s?null:((o>n||n!=n)&&(n=o),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,n,s,r){Ic.subVectors(t,e),qa.subVectors(n,e),Lc.crossVectors(Ic,qa);let a,o=this.direction.dot(Lc);if(o>0){if(s)return null;a=1}else{if(!(o<0))return null;a=-1,o=-o}Ci.subVectors(this.origin,e);let l=a*this.direction.dot(qa.crossVectors(Ci,qa));if(l<0)return null;let c=a*this.direction.dot(Ic.cross(Ci));if(c<0||l+c>o)return null;let h=-a*Ci.dot(Lc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,m,_,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,m,_,f)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,m,_,f){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=p,g[7]=m,g[11]=_,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,m=c*h,_=c*u;t[0]=d+_*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,m=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,m=o*h,_=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,p=a*c,m=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yg,e,vg)}lookAt(e,t,n){let s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Pi.crossVectors(n,rn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Pi.crossVectors(n,rn)),Pi.normalize(),$a.crossVectors(rn,Pi),s[0]=Pi.x,s[4]=$a.x,s[8]=rn.x,s[1]=Pi.y,s[5]=$a.y,s[9]=rn.y,s[2]=Pi.z,s[6]=$a.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],_=n[6],f=n[10],g=n[14],y=n[3],v=n[7],x=n[11],S=n[15],b=s[0],C=s[4],L=s[8],P=s[12],k=s[1],G=s[5],O=s[9],Y=s[13],H=s[2],X=s[6],B=s[10],K=s[14],Z=s[3],de=s[7],pe=s[11],fe=s[15];return r[0]=a*b+o*k+l*H+c*Z,r[4]=a*C+o*G+l*X+c*de,r[8]=a*L+o*O+l*B+c*pe,r[12]=a*P+o*Y+l*K+c*fe,r[1]=h*b+u*k+d*H+p*Z,r[5]=h*C+u*G+d*X+p*de,r[9]=h*L+u*O+d*B+p*pe,r[13]=h*P+u*Y+d*K+p*fe,r[2]=m*b+_*k+f*H+g*Z,r[6]=m*C+_*G+f*X+g*de,r[10]=m*L+_*O+f*B+g*pe,r[14]=m*P+_*Y+f*K+g*fe,r[3]=y*b+v*k+x*H+S*Z,r[7]=y*C+v*G+x*X+S*de,r[11]=y*L+v*O+x*B+S*pe,r[15]=y*P+v*Y+x*K+S*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14];return e[3]*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+e[7]*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+e[11]*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+e[15]*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],_=e[13],f=e[14],g=e[15],y=u*f*c-_*d*c+_*l*p-o*f*p-u*l*g+o*d*g,v=m*d*c-h*f*c-m*l*p+a*f*p+h*l*g-a*d*g,x=h*_*c-m*u*c+m*o*p-a*_*p-h*o*g+a*u*g,S=m*u*l-h*_*l-m*o*d+a*_*d+h*o*f-a*u*f,b=t*y+n*v+s*x+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=y*C,e[1]=(_*d*r-u*f*r-_*s*p+n*f*p+u*s*g-n*d*g)*C,e[2]=(o*f*r-_*l*r+_*s*c-n*f*c-o*s*g+n*l*g)*C,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*C,e[4]=v*C,e[5]=(h*f*r-m*d*r+m*s*p-t*f*p-h*s*g+t*d*g)*C,e[6]=(m*l*r-a*f*r-m*s*c+t*f*c+a*s*g-t*l*g)*C,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*C,e[8]=x*C,e[9]=(m*u*r-h*_*r-m*n*p+t*_*p+h*n*g-t*u*g)*C,e[10]=(a*_*r-m*o*r+m*n*c-t*_*c-a*n*g+t*o*g)*C,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*C,e[12]=S*C,e[13]=(h*_*s-m*u*s+m*n*d-t*_*d-h*n*f+t*u*f)*C,e[14]=(m*o*s-a*_*s-m*n*l+t*_*l+a*n*f-t*o*f)*C,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*C,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,_=a*h,f=a*u,g=o*u,y=l*c,v=l*h,x=l*u,S=n.x,b=n.y,C=n.z;return s[0]=(1-(_+g))*S,s[1]=(p+x)*S,s[2]=(m-v)*S,s[3]=0,s[4]=(p-x)*b,s[5]=(1-(d+g))*b,s[6]=(f+y)*b,s[7]=0,s[8]=(m+v)*C,s[9]=(f-y)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let l=1/r,c=1/a,h=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===_i)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else{if(o!==Hr)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);m=-a/(a-r),_=-a*r/(a-r)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===_i)m=-2/(a-r),_=-(a+r)/(a-r);else{if(o!==Hr)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);m=-1/(a-r),_=-r/(a-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new A,Rn=new De,yg=new A(0,0,0),vg=new A(1,1,1),Pi=new A,$a=new A,rn=new A,Dd=new De,Nd=new en,Pn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xg=0,Ud=new A,Us=new en,di=new De,Za=new A,Cr=new A,Mg=new A,bg=new en,Od=new A(1,0,0),Fd=new A(0,1,0),Bd=new A(0,0,1),kd={type:"added"},Sg={type:"removed"},Os={type:"childadded",child:null},Dc={type:"childremoved",child:null},Ut=class i extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new Pn,n=new en,s=new A(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new De},normalMatrix:{value:new Ne}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(Fd,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return Ud.copy(e).applyQuaternion(this.quaternion),this.position.add(Ud.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(Fd,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(Cr,Za,this.up):di.lookAt(Za,Cr,this.up),this.quaternion.setFromRotationMatrix(di),s&&(di.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(di),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),Os.child=e,this.dispatchEvent(Os),Os.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg),Dc.child=e,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,e,Mg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Ut.DEFAULT_UP=new A(0,1,0),Ut.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new A,pi=new A,Nc=new A,mi=new A,Fs=new A,Bs=new A,Hd=new A,Uc=new A,Oc=new A,Fc=new A,Bc=new pt,kc=new pt,Hc=new pt,fi=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),pi.subVectors(n,t),Nc.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(pi),l=Cn.dot(Nc),c=pi.dot(pi),h=pi.dot(Nc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,mi)!==null&&mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bc.setScalar(0),kc.setScalar(0),Hc.setScalar(0),Bc.fromBufferAttribute(e,t),kc.fromBufferAttribute(e,n),Hc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Hc,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),pi.subVectors(e,t),Cn.cross(pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),.5*Cn.cross(pi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,n),Bs.subVectors(r,n),Uc.subVectors(e,n);let l=Fs.dot(Uc),c=Bs.dot(Uc);if(l<=0&&c<=0)return t.copy(n);Oc.subVectors(e,s);let h=Fs.dot(Oc),u=Bs.dot(Oc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Fs,a);Fc.subVectors(e,r);let p=Fs.dot(Fc),m=Bs.dot(Fc);if(m>=0&&p<=m)return t.copy(r);let _=p*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(n).addScaledVector(Bs,o);let f=h*m-p*u;if(f<=0&&u-h>=0&&p-m>=0)return Hd.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(Hd,o);let g=1/(f+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(Fs,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},em={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Ae=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=nh(e,1),t=Ue(t,0,1),n=Ue(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zc(a,r,e+1/3),this.g=zc(a,r,e),this.b=zc(a,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Kt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let n=em[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return qe.workingToColorSpace(Vt.copy(this),e),65536*Math.round(Ue(255*Vt.r,0,255))+256*Math.round(Ue(255*Vt.g,0,255))+Math.round(Ue(255*Vt.b,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(Vt.copy(this),t);let n=Vt.r,s=Vt.g,r=Vt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(Vt.copy(this),t),e.r=Vt.r,e.g=Vt.g,e.b=Vt.b,e}getStyle(e=Kt){qe.workingToColorSpace(Vt.copy(this),e);let t=Vt.r,n=Vt.g,s=Vt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Ka);let n=Ur(Ii.h,Ka.h,t),s=Ur(Ii.s,Ka.s,t),r=Ur(Ii.l,Ka.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Vt=new Ae;Ae.NAMES=em;var wg=0,vi=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ut=class extends vi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ay=Eg();function Eg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}var wt=new A,Ja=new ee,Tg=0,Xt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Tg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ja.fromBufferAttribute(this,t),Ja.applyMatrix3(e),this.setXY(t,Ja.x,Ja.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Zt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),n=Zt(n,this.array),s=Zt(s,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==th&&(e.usage=this.usage),e}};var Wr=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Xr=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ye=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ag=0,fn=new De,Gc=new Ut,ks=new A,an=new _n,Pr=new _n,Lt=new A,Ye=class i extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kh(e)?Xr:Wr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fn.makeRotationFromQuaternion(e),this.applyMatrix4(fn),this}rotateX(e){return fn.makeRotationX(e),this.applyMatrix4(fn),this}rotateY(e){return fn.makeRotationY(e),this.applyMatrix4(fn),this}rotateZ(e){return fn.makeRotationZ(e),this.applyMatrix4(fn),this}translate(e,t,n){return fn.makeTranslation(e,t,n),this.applyMatrix4(fn),this}scale(e,t,n){return fn.makeScale(e,t,n),this.applyMatrix4(fn),this}lookAt(e){return Gc.lookAt(e),Gc.updateMatrix(),this.applyMatrix4(Gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new A,1/0);if(e){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(an.min,Pr.min),an.expandByPoint(Lt),Lt.addVectors(an.max,Pr.max),an.expandByPoint(Lt)):(an.expandByPoint(Pr.min),an.expandByPoint(Pr.max))}an.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Lt.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),Lt.add(ks)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new A,l[L]=new A;let c=new A,h=new A,u=new A,d=new ee,p=new ee,m=new ee,_=new A,f=new A;function g(L,P,k){c.fromBufferAttribute(n,L),h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,k),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,P),m.fromBufferAttribute(r,k),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let G=1/(p.x*m.y-m.x*p.y);isFinite(G)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(G),f.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(G),o[L].add(_),o[P].add(_),o[k].add(_),l[L].add(f),l[P].add(f),l[k].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,P=y.length;L<P;++L){let k=y[L],G=k.start;for(let O=G,Y=G+k.count;O<Y;O+=3)g(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let v=new A,x=new A,S=new A,b=new A;function C(L){S.fromBufferAttribute(s,L),b.copy(S);let P=o[L];v.copy(P),v.sub(S.multiplyScalar(S.dot(P))).normalize(),x.crossVectors(b,P);let k=x.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,k)}for(let L=0,P=y.length;L<P;++L){let k=y[L],G=k.start;for(let O=G,Y=G+k.count;O<Y;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xt(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let d=0,p=e.count;d<p;d+=3){let m=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let _=0,f=l.length;_<f;_++){p=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let g=0;g<h;g++)d[m++]=c[p++]}return new Xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=e(s[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zd=new De,ss=new yi,Qa=new yn,Gd=new A,eo=new A,to=new A,no=new A,Vc=new A,io=new A,Vd=new A,so=new A,J=class extends Ut{constructor(e=new Ye,t=new ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){io.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Vc.fromBufferAttribute(u,e),a?io.addScaledVector(Vc,h):io.addScaledVector(Vc.sub(t),h))}t.add(io)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(r),ss.copy(e.ray).recast(e.near),Qa.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Qa,Gd)===null||ss.origin.distanceToSquared(Gd)>(e.far-e.near)**2))return;zd.copy(r).invert(),ss.copy(e.ray).applyMatrix4(zd),n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ss)}}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=a[f.materialIndex];for(let y=Math.max(f.start,p.start),v=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));y<v;y+=3)s=ro(this,g,e,n,c,h,u,o.getX(y),o.getX(y+1),o.getX(y+2)),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}else for(let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);m<_;m+=3)s=ro(this,a,e,n,c,h,u,o.getX(m),o.getX(m+1),o.getX(m+2)),s&&(s.faceIndex=Math.floor(m/3),t.push(s));else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let f=d[m],g=a[f.materialIndex];for(let y=Math.max(f.start,p.start),v=Math.min(l.count,Math.min(f.start+f.count,p.start+p.count));y<v;y+=3)s=ro(this,g,e,n,c,h,u,y,y+1,y+2),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=f.materialIndex,t.push(s))}else for(let m=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);m<_;m+=3)s=ro(this,a,e,n,c,h,u,m,m+1,m+2),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}};function ro(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,eo),i.getVertexPosition(l,to),i.getVertexPosition(c,no);let h=function(u,d,p,m,_,f,g,y){let v;if(v=d.side===1?m.intersectTriangle(g,f,_,!0,y):m.intersectTriangle(_,f,g,d.side===0,y),v===null)return null;so.copy(y),so.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(so);return x<p.near||x>p.far?null:{distance:x,point:so.clone(),object:u}}(i,e,t,n,eo,to,no,Vd);if(h){let u=new A;fi.getBarycoord(Vd,eo,to,no,u),s&&(h.uv=fi.getInterpolatedAttribute(s,o,l,c,u,new ee)),r&&(h.uv1=fi.getInterpolatedAttribute(r,o,l,c,u,new ee)),a&&(h.normal=fi.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new A,materialIndex:0};fi.getNormal(eo,to,no,d.normal),h.face=d,h.barycoord=u}return h}var Ee=class i extends Ye{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;function m(_,f,g,y,v,x,S,b,C,L,P){let k=x/C,G=S/L,O=x/2,Y=S/2,H=b/2,X=C+1,B=L+1,K=0,Z=0,de=new A;for(let pe=0;pe<B;pe++){let fe=pe*G-Y;for(let be=0;be<X;be++){let ne=be*k-O;de[_]=ne*y,de[f]=fe*v,de[g]=H,c.push(de.x,de.y,de.z),de[_]=0,de[f]=0,de[g]=b>0?1:-1,h.push(de.x,de.y,de.z),u.push(be/C),u.push(1-pe/L),K+=1}}for(let pe=0;pe<L;pe++)for(let fe=0;fe<C;fe++){let be=d+fe+X*pe,ne=d+fe+X*(pe+1),ae=d+(fe+1)+X*(pe+1),re=d+(fe+1)+X*pe;l.push(be,ne,re),l.push(ne,ae,re),Z+=6}o.addGroup(p,Z,P),p+=Z,d+=K}m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ys(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function jt(i){let e={};for(let t=0;t<i.length;t++){let n=ys(i[t]);for(let s in n)e[s]=n[s]}return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var tm={clone:ys,merge:jt},In=class extends vi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=function(t){let n=[];for(let s=0;s<t.length;s++)n.push(t[s].clone());return n}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$s=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Li=new A,Wd=new ee,Xd=new ee,Wt=class extends $s{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*js*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Vs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*js*Math.atan(Math.tan(.5*Vs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Wd,Xd),t.subVectors(Xd,Wd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Vs*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,To=class extends Ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Hs,1,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Hs,1,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Hs,1,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Hs,1,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Hs,1,e,t);l.layers=this.layers,this.add(l);let c=new Wt(Hs,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_i)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Hr)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},jr=class extends Jt{constructor(e=[],t=301,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ao=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new jr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ee(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;let a=new J(s,r),o=t.minFilter;return t.minFilter===ms&&(t.minFilter=Wn),new To(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},st=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rg={type:"move"},Zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),g=this._getHandJoint(c,_);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Yr=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ry=new A;var Cy=new A,Py=new A,Iy=new A,Ly=new ee,Dy=new ee,Ny=new De,Uy=new A,Oy=new A,Fy=new A,By=new ee,ky=new ee,Hy=new ee;var zy=new A,Gy=new A;var Vy=new A,Wy=new pt,Xy=new pt,jy=new A,Yy=new De,qy=new A,$y=new yn,Zy=new De,Ky=new yi;var Ro=class extends Jt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Jy=new De,Qy=new De;var qr=class extends Xt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zs=new De,jd=new De,ao=[],Yd=new _n,Cg=new De,Ir=new J,Lr=new yn,$r=class extends J{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Yd.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Lr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Lr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lr.copy(this.boundingSphere),Lr.applyMatrix4(n),e.ray.intersectsSphere(Lr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zs),jd.multiplyMatrices(n,zs),Ir.matrixWorld=jd,Ir.raycast(e,ao);for(let a=0,o=ao.length;a<o;a++){let l=ao[a];l.instanceId=r,l.object=this,t.push(l)}ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ro(new Float32Array(s*this.count),s,this.count,Ml,Ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Wc=new A,Pg=new A,Ig=new Ne,gn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Wc.subVectors(n,t).cross(Pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Wc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ig.getNormalMatrix(e),s=this.coplanarPoint(Wc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new yn,Lg=new ee(.5,.5),oo=new A,Ui=class{constructor(e=new gn,t=new gn,n=new gn,s=new gn,r=new gn,a=new gn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],m=r[8],_=r[9],f=r[10],g=r[11],y=r[12],v=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-a,p-h,g-m,S-y).normalize(),s[1].setComponents(c+a,p+h,g+m,S+y).normalize(),s[2].setComponents(c+o,p+u,g+_,S+v).normalize(),s[3].setComponents(c-o,p-u,g-_,S-v).normalize(),n)s[4].setComponents(l,d,f,x).normalize(),s[5].setComponents(c-l,p-d,g-f,S-x).normalize();else if(s[4].setComponents(c-l,p-d,g-f,S-x).normalize(),t===_i)s[5].setComponents(c+l,p+d,g+f,S+x).normalize();else{if(t!==Hr)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,d,f,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=Lg.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hn=new De,zn=new Ui,Co=class i{constructor(){this.coordinateSystem=_i}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Hn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),zn.setFromProjectionMatrix(Hn,s.coordinateSystem,s.reversedDepth),zn.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Hn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),zn.setFromProjectionMatrix(Hn,s.coordinateSystem,s.reversedDepth),zn.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Hn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),zn.setFromProjectionMatrix(Hn,s.coordinateSystem,s.reversedDepth),zn.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Hn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),zn.setFromProjectionMatrix(Hn,s.coordinateSystem,s.reversedDepth),zn.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let s=t.cameras[n];if(Hn.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),zn.setFromProjectionMatrix(Hn,s.coordinateSystem,s.reversedDepth),zn.containsPoint(e))return!0}return!1}clone(){return new i}};var ih=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},ev=new De,tv=new Ae(1,1,1),nv=new Ui,iv=new Co,sv=new _n,rv=new yn,av=new A,ov=new A,lv=new A,cv=new ih,hv=new J;var Yn=class extends vi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Po=new A,Io=new A,qd=new De,Dr=new yi,lo=new yn,Xc=new A,$d=new A,ls=class extends Ut{constructor(e=new Ye,t=new Yn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Po.fromBufferAttribute(t,s-1),Io.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Po.distanceTo(Io);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(s),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;qd.copy(s).invert(),Dr.copy(e.ray).applyMatrix4(qd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let m=d,_=p-1;m<_;m+=c){let f=h.getX(m),g=h.getX(m+1),y=co(this,e,Dr,l,f,g,m);y&&t.push(y)}if(this.isLineLoop){let m=h.getX(p-1),_=h.getX(d),f=co(this,e,Dr,l,m,_,p-1);f&&t.push(f)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,_=p-1;m<_;m+=c){let f=co(this,e,Dr,l,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){let m=co(this,e,Dr,l,p-1,d,p-1);m&&t.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function co(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Po.fromBufferAttribute(o,s),Io.fromBufferAttribute(o,r),t.distanceSqToSegment(Po,Io,Xc,$d)>n)return;Xc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Xc);return l<e.near||l>e.far?void 0:{distance:l,point:$d.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Zd=new A,Kd=new A,cs=class extends ls{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Zd.fromBufferAttribute(t,s),Kd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Zd.distanceTo(Kd);e.setAttribute("lineDistance",new ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var uv=new De,dv=new yi,pv=new yn,mv=new A;var Zr=class extends Jt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Kr=class extends Jt{constructor(e,t,n=1014,s,r,a,o=1003,l=1003,c,h=1026,u=1){if(h!==ya&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Jr=class extends Jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Lo=class i extends Ye{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,m=2*n+r,_=s+1,f=new A,g=new A;for(let y=0;y<=m;y++){let v=0,x=0,S=0,b=0;if(y<=n){let P=y/n,k=P*Math.PI/2;x=-h-e*Math.cos(k),S=e*Math.sin(k),b=-e*Math.cos(k),v=P*u}else if(y<=n+r){let P=(y-n)/r;x=P*t-h,S=e,b=0,v=u+P*d}else{let P=(y-n-r)/n,k=P*Math.PI/2;x=h+e*Math.sin(k),S=e*Math.cos(k),b=e*Math.sin(k),v=u+d+P*u}let C=Math.max(0,Math.min(1,v/p)),L=0;y===0?L=.5/s:y===m&&(L=-.5/s);for(let P=0;P<=s;P++){let k=P/s,G=k*Math.PI*2,O=Math.sin(G),Y=Math.cos(G);g.x=-S*Y,g.y=x,g.z=S*O,o.push(g.x,g.y,g.z),f.set(-S*Y,b,S*O),f.normalize(),l.push(f.x,f.y,f.z),c.push(k+L,C)}if(y>0){let P=(y-1)*_;for(let k=0;k<s;k++){let G=P+k,O=P+k+1,Y=y*_+k,H=y*_+k+1;a.push(G,O,Y),a.push(O,H,Y)}}}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},tn=class i extends Ye{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new A,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Et=class i extends Ye{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,_=[],f=n/2,g=0;function y(v){let x=m,S=new ee,b=new A,C=0,L=v===!0?e:t,P=v===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,f*P,0),d.push(0,P,0),p.push(.5,.5),m++;let k=m;for(let G=0;G<=s;G++){let O=G/s*l+o,Y=Math.cos(O),H=Math.sin(O);b.x=L*H,b.y=f*P,b.z=L*Y,u.push(b.x,b.y,b.z),d.push(0,P,0),S.x=.5*Y+.5,S.y=.5*H*P+.5,p.push(S.x,S.y),m++}for(let G=0;G<s;G++){let O=x+G,Y=k+G;v===!0?h.push(Y,Y+1,O):h.push(Y+1,Y,O),C+=3}c.addGroup(g,C,v===!0?1:2),g+=C}(function(){let v=new A,x=new A,S=0,b=(t-e)/n;for(let C=0;C<=r;C++){let L=[],P=C/r,k=P*(t-e)+e;for(let G=0;G<=s;G++){let O=G/s,Y=O*l+o,H=Math.sin(Y),X=Math.cos(Y);x.x=k*H,x.y=-P*n+f,x.z=k*X,u.push(x.x,x.y,x.z),v.set(H,b,X).normalize(),d.push(v.x,v.y,v.z),p.push(O,1-P),L.push(m++)}_.push(L)}for(let C=0;C<s;C++)for(let L=0;L<r;L++){let P=_[L][C],k=_[L+1][C],G=_[L+1][C+1],O=_[L][C+1];(e>0||L!==0)&&(h.push(P,k,O),S+=3),(t>0||L!==r-1)&&(h.push(k,G,O),S+=3)}c.addGroup(g,S,0),g+=S})(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oi=class i extends Et{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Fi=class i extends Ye{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];function o(p,m,_,f){let g=f+1,y=[];for(let v=0;v<=g;v++){y[v]=[];let x=p.clone().lerp(_,v/g),S=m.clone().lerp(_,v/g),b=g-v;for(let C=0;C<=b;C++)y[v][C]=C===0&&v===g?x:x.clone().lerp(S,C/b)}for(let v=0;v<g;v++)for(let x=0;x<2*(g-v)-1;x++){let S=Math.floor(x/2);x%2==0?(l(y[v][S+1]),l(y[v+1][S]),l(y[v][S])):(l(y[v][S+1]),l(y[v+1][S+1]),l(y[v+1][S]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,m){let _=3*p;m.x=e[_+0],m.y=e[_+1],m.z=e[_+2]}function h(p,m,_,f){f<0&&p.x===1&&(a[m]=p.x-1),_.x===0&&_.z===0&&(a[m]=f/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let m=new A,_=new A,f=new A;for(let g=0;g<t.length;g+=3)c(t[g+0],m),c(t[g+1],_),c(t[g+2],f),o(m,_,f,p)})(s),function(p){let m=new A;for(let _=0;_<r.length;_+=3)m.x=r[_+0],m.y=r[_+1],m.z=r[_+2],m.normalize().multiplyScalar(p),r[_+0]=m.x,r[_+1]=m.y,r[_+2]=m.z}(n),function(){let p=new A;for(let m=0;m<r.length;m+=3){p.x=r[m+0],p.y=r[m+1],p.z=r[m+2];let _=u(p)/2/Math.PI+.5,f=d(p)/Math.PI+.5;a.push(_,1-f)}(function(){let m=new A,_=new A,f=new A,g=new A,y=new ee,v=new ee,x=new ee;for(let S=0,b=0;S<r.length;S+=9,b+=6){m.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),f.set(r[S+6],r[S+7],r[S+8]),y.set(a[b+0],a[b+1]),v.set(a[b+2],a[b+3]),x.set(a[b+4],a[b+5]),g.copy(m).add(_).add(f).divideScalar(3);let C=u(g);h(y,b+0,m,C),h(v,b+2,_,C),h(x,b+4,f,C)}})(),function(){for(let m=0;m<a.length;m+=6){let _=a[m+0],f=a[m+2],g=a[m+4],y=Math.max(_,f,g),v=Math.min(_,f,g);y>.9&&v<.1&&(_<.2&&(a[m+0]+=1),f<.2&&(a[m+2]+=1),g<.2&&(a[m+4]+=1))}}()}(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Do=class i extends Fi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ho=new A,uo=new A,jc=new A,po=new fi,No=class extends Ye{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Vs*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);let{a:_,b:f,c:g}=po;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),po.getNormal(jc),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let v=(y+1)%3,x=u[y],S=u[v],b=po[h[y]],C=po[h[v]],L=`${x}_${S}`,P=`${S}_${x}`;P in d&&d[P]?(jc.dot(d[P].normal)<=r&&(p.push(b.x,b.y,b.z),p.push(C.x,C.y,C.z)),d[P]=null):L in d||(d[L]={index0:c[y],index1:c[v],normal:jc.clone()})}}for(let m in d)if(d[m]){let{index0:_,index1:f}=d[m];ho.fromBufferAttribute(o,_),uo.fromBufferAttribute(o,f),p.push(ho.x,ho.y,ho.z),p.push(uo.x,uo.y,uo.z)}this.setAttribute("position",new ye(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else{if(!(o>0)){c=s;break}c=s-1}if(s=c,n[s]===a)return s/(r-1);let h=n[s];return(s+(a-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new A,s=[],r=[],a=[],o=new A,l=new De;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ue(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ue(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ks=class extends ln{constructor(e=0,t=0,n=1,s=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=a?0:s),this.aClockwise!==!0||a||(r===s?r=-s:r-=s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Uo=class extends Ks{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r;return i+e*r+t*a+n*(a*r)}}}var mo=new A,Yc=new Qh,qc=new Qh,$c=new Qh,Oo=class extends ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=s[(c-1)%r]:(mo.subVectors(s[0],s[1]).add(s[0]),o=mo);let u=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(mo.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=mo),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(o.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),f=Math.pow(d.distanceToSquared(l),p);_<1e-4&&(_=1),m<1e-4&&(m=_),f<1e-4&&(f=_),Yc.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,m,_,f),qc.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,m,_,f),$c.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,m,_,f)}else this.curveType==="catmullrom"&&(Yc.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),qc.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),$c.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Yc.calc(h),qc.calc(h),$c.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jd(i,e,t,n,s){let r=.5*(n-e),a=.5*(s-t),o=i*i;return(2*t-2*n+r+a)*(i*o)+(-3*t+3*n-2*r-a)*o+r*i+t}function Or(i,e,t,n){return function(s,r){let a=1-s;return a*a*r}(i,e)+function(s,r){return 2*(1-s)*s*r}(i,t)+function(s,r){return s*s*r}(i,n)}function Fr(i,e,t,n,s){return function(r,a){let o=1-r;return o*o*o*a}(i,e)+function(r,a){let o=1-r;return 3*o*o*r*a}(i,t)+function(r,a){return 3*(1-r)*r*r*a}(i,n)+function(r,a){return r*r*r*a}(i,s)}var Qr=class extends ln{constructor(e=new ee,t=new ee,n=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fo=class extends ln{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Fr(e,s.x,r.x,a.x,o.x),Fr(e,s.y,r.y,a.y,o.y),Fr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ea=class extends ln{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bo=class extends ln{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ta=class extends ln{constructor(e=new ee,t=new ee,n=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(e,s.x,r.x,a.x),Or(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},na=class extends ln{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Or(e,s.x,r.x,a.x),Or(e,s.y,r.y,a.y),Or(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ia=class extends ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jd(o,l.x,c.x,h.x,u.x),Jd(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ee().fromArray(s))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:Oo,CubicBezierCurve:Qr,CubicBezierCurve3:Fo,EllipseCurve:Ks,LineCurve:ea,LineCurve3:Bo,QuadraticBezierCurve:ta,QuadraticBezierCurve3:na,SplineCurve:ia}),Ho=class extends ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ko[s.type]().fromJSON(s))}return this}},sa=class extends Ho{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ea(this.currentPoint.clone(),new ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ta(this.currentPoint.clone(),new ee(e,t),new ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Qr(this.currentPoint.clone(),new ee(e,t),new ee(n,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ia(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ks(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},hs=class extends sa{constructor(e){super(e),this.uuid=_s(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new sa().fromJSON(s))}return this}};function Dg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Qd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=function(h,u,d,p){let m=[];for(let _=0,f=u.length;_<f;_++){let g=Qd(h,u[_]*p,_<f-1?u[_+1]*p:h.length,p,!1);g===g.next&&(g.steiner=!0),m.push(zg(g))}m.sort(Bg);for(let _=0;_<m.length;_++)d=kg(m[_],d);return d}(i,e,r,t)),i.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=t;d<s;d+=t){let p=i[d],m=i[d+1];p<o&&(o=p),m<l&&(l=m),p>h&&(h=p),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ra(r,a,t,o,l,c,0),a}function Qd(i,e,t,n,s){let r;if(s===function(a,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(a[d]-a[u])*(a[u+1]+a[d+1]),d=u;return h}(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=ep(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=ep(a/n|0,i[a],i[a+1],r);return r&&Js(r,r.next)&&(oa(r),r=r.next),r}function us(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Js(n,n.next)&&vt(n.prev,n,n.next)!==0)n=n.next;else{if(oa(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ra(i,e,t,n,s,r,a){if(!i)return;!a&&r&&function(l,c,h,u){let d=l;do d.z===0&&(d.z=sh(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,function(p){let m,_=1;do{let f,g=p;p=null;let y=null;for(m=0;g;){m++;let v=g,x=0;for(let b=0;b<_&&(x++,v=v.nextZ,v);b++);let S=_;for(;x>0||S>0&&v;)x!==0&&(S===0||!v||g.z<=v.z)?(f=g,g=g.nextZ,x--):(f=v,v=v.nextZ,S--),y?y.nextZ=f:p=f,f.prevZ=y,y=f;g=v}y.nextZ=null,_*=2}while(m>1)}(d)}(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ug(i,n,s,r):Ng(i))e.push(l.i,i.i,c.i),oa(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?ra(i=Og(us(i),e),e,t,n,s,r,2):a===2&&Fg(i,e,t,n,s,r):ra(us(i),e,t,n,s,r,1);break}}}function Ng(i){let e=i.prev,t=i,n=i.next;if(vt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&Nr(s,o,r,l,a,c,m.x,m.y)&&vt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ug(i,e,t,n){let s=i.prev,r=i,a=i.next;if(vt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),m=Math.min(h,u,d),_=Math.max(o,l,c),f=Math.max(h,u,d),g=sh(p,m,e,t,n),y=sh(_,f,e,t,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=g&&x&&x.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==s&&v!==a&&Nr(o,h,l,u,c,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=_&&x.y>=m&&x.y<=f&&x!==s&&x!==a&&Nr(o,h,l,u,c,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=g;){if(v.x>=p&&v.x<=_&&v.y>=m&&v.y<=f&&v!==s&&v!==a&&Nr(o,h,l,u,c,d,v.x,v.y)&&vt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=_&&x.y>=m&&x.y<=f&&x!==s&&x!==a&&Nr(o,h,l,u,c,d,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Og(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Js(n,s)&&im(n,t,t.next,s)&&aa(n,s)&&aa(s,n)&&(e.push(n.i,t.i,s.i),oa(t),oa(t.next),t=i=s),t=t.next}while(t!==i);return us(t)}function Fg(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gg(a,o)){let l=sm(a,o);return a=us(a,a.next),l=us(l,l.next),ra(a,e,t,n,s,r,0),void ra(l,e,t,n,s,r,0)}o=o.next}a=a.next}while(a!==i)}function Bg(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function kg(i,e){let t=function(s,r){let a=r,o=s.x,l=s.y,c,h=-1/0;if(Js(s,a))return a;do{if(Js(s,a.next))return a.next;if(l<=a.y&&l>=a.next.y&&a.next.y!==a.y){let _=a.x+(l-a.y)*(a.next.x-a.x)/(a.next.y-a.y);if(_<=o&&_>h&&(h=_,c=a.x<a.next.x?a:a.next,_===o))return c}a=a.next}while(a!==r);if(!c)return null;let u=c,d=c.x,p=c.y,m=1/0;a=c;do{if(o>=a.x&&a.x>=d&&o!==a.x&&nm(l<p?o:h,l,d,p,l<p?h:o,l,a.x,a.y)){let _=Math.abs(l-a.y)/(o-a.x);aa(a,s)&&(_<m||_===m&&(a.x>c.x||a.x===c.x&&Hg(c,a)))&&(c=a,m=_)}a=a.next}while(a!==u);return c}(i,e);if(!t)return e;let n=sm(t,i);return us(n,n.next),us(t,t.next)}function Hg(i,e){return vt(i.prev,i,e.prev)<0&&vt(e.next,i,i.next)<0}function sh(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function zg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function nm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Nr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&nm(i,e,t,n,s,r,a,o)}function Gg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!function(t,n){let s=t;do{if(s.i!==t.i&&s.next.i!==t.i&&s.i!==n.i&&s.next.i!==n.i&&im(s,s.next,t,n))return!0;s=s.next}while(s!==t);return!1}(i,e)&&(aa(i,e)&&aa(e,i)&&function(t,n){let s=t,r=!1,a=(t.x+n.x)/2,o=(t.y+n.y)/2;do s.y>o!=s.next.y>o&&s.next.y!==s.y&&a<(s.next.x-s.x)*(o-s.y)/(s.next.y-s.y)+s.x&&(r=!r),s=s.next;while(s!==t);return r}(i,e)&&(vt(i.prev,i,e.prev)||vt(i,e.prev,e))||Js(i,e)&&vt(i.prev,i,i.next)>0&&vt(e.prev,e,e.next)>0)}function vt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Js(i,e){return i.x===e.x&&i.y===e.y}function im(i,e,t,n){let s=go(vt(i,e,t)),r=go(vt(i,e,n)),a=go(vt(t,n,i)),o=go(vt(t,n,e));return s!==r&&a!==o||!(s!==0||!fo(i,t,e))||!(r!==0||!fo(i,n,e))||!(a!==0||!fo(t,i,n))||!(o!==0||!fo(t,e,n))}function fo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function go(i){return i>0?1:i<0?-1:0}function aa(i,e){return vt(i.prev,i,i.next)<0?vt(i,e,i.next)>=0&&vt(i,i.prev,e)>=0:vt(i,e,i.prev)<0||vt(i,i.next,e)<0}function sm(i,e){let t=rh(i.i,i.x,i.y),n=rh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ep(i,e,t,n){let s=rh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var ah=class{static triangulate(e,t,n=2){return Dg(e,t,n)}},Gn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];tp(e),np(n,e);let a=e.length;t.forEach(tp);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,np(n,t[l]);let o=ah.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function tp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function np(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var zo=class i extends Ye{constructor(e=new hs([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Vg,v,x,S,b,C,L=!1;g&&(v=g.getSpacedPoints(h),L=!0,d=!1,x=g.computeFrenetFrames(h,!1),S=new A,b=new A,C=new A),d||(f=0,p=0,m=0,_=0);let P=o.extractPoints(c),k=P.shape,G=P.holes;if(!Gn.isClockWise(k)){k=k.reverse();for(let D=0,M=G.length;D<M;D++){let R=G[D];Gn.isClockWise(R)&&(G[D]=R.reverse())}}function O(D){let M=10000000000000001e-36,R=D[0];for(let U=1;U<=D.length;U++){let I=U%D.length,q=D[I],z=q.x-R.x,V=q.y-R.y,ie=z*z+V*V,ce=Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(R.x),Math.abs(R.y));ie<=M*ce*ce?(D.splice(I,1),U--):R=q}}O(k),G.forEach(O);let Y=G.length,H=k;for(let D=0;D<Y;D++){let M=G[D];k=k.concat(M)}function X(D,M,R){return M||console.error("THREE.ExtrudeGeometry: vec does not exist"),D.clone().addScaledVector(M,R)}let B=k.length;function K(D,M,R){let U,I,q,z=D.x-M.x,V=D.y-M.y,ie=R.x-D.x,ce=R.y-D.y,se=z*z+V*V,ge=z*ce-V*ie;if(Math.abs(ge)>Number.EPSILON){let xe=Math.sqrt(se),we=Math.sqrt(ie*ie+ce*ce),ze=M.x-V/xe,Je=M.y+z/xe,Qe=((R.x-ce/we-ze)*ce-(R.y+ie/we-Je)*ie)/(z*ce-V*ie);U=ze+z*Qe-D.x,I=Je+V*Qe-D.y;let he=U*U+I*I;if(he<=2)return new ee(U,I);q=Math.sqrt(he/2)}else{let xe=!1;z>Number.EPSILON?ie>Number.EPSILON&&(xe=!0):z<-Number.EPSILON?ie<-Number.EPSILON&&(xe=!0):Math.sign(V)===Math.sign(ce)&&(xe=!0),xe?(U=-V,I=z,q=Math.sqrt(se)):(U=z,I=V,q=Math.sqrt(se/2))}return new ee(U/q,I/q)}let Z=[];for(let D=0,M=H.length,R=M-1,U=D+1;D<M;D++,R++,U++)R===M&&(R=0),U===M&&(U=0),Z[D]=K(H[D],H[R],H[U]);let de=[],pe,fe,be=Z.concat();for(let D=0,M=Y;D<M;D++){let R=G[D];pe=[];for(let U=0,I=R.length,q=I-1,z=U+1;U<I;U++,q++,z++)q===I&&(q=0),z===I&&(z=0),pe[U]=K(R[U],R[q],R[z]);de.push(pe),be=be.concat(pe)}if(f===0)fe=Gn.triangulateShape(H,G);else{let D=[],M=[];for(let R=0;R<f;R++){let U=R/f,I=p*Math.cos(U*Math.PI/2),q=m*Math.sin(U*Math.PI/2)+_;for(let z=0,V=H.length;z<V;z++){let ie=X(H[z],Z[z],q);me(ie.x,ie.y,-I),U===0&&D.push(ie)}for(let z=0,V=Y;z<V;z++){let ie=G[z];pe=de[z];let ce=[];for(let se=0,ge=ie.length;se<ge;se++){let xe=X(ie[se],pe[se],q);me(xe.x,xe.y,-I),U===0&&ce.push(xe)}U===0&&M.push(ce)}}fe=Gn.triangulateShape(D,M)}let ne=fe.length,ae=m+_;for(let D=0;D<B;D++){let M=d?X(k[D],be[D],ae):k[D];L?(b.copy(x.normals[0]).multiplyScalar(M.x),S.copy(x.binormals[0]).multiplyScalar(M.y),C.copy(v[0]).add(b).add(S),me(C.x,C.y,C.z)):me(M.x,M.y,0)}for(let D=1;D<=h;D++)for(let M=0;M<B;M++){let R=d?X(k[M],be[M],ae):k[M];L?(b.copy(x.normals[D]).multiplyScalar(R.x),S.copy(x.binormals[D]).multiplyScalar(R.y),C.copy(v[D]).add(b).add(S),me(C.x,C.y,C.z)):me(R.x,R.y,u/h*D)}for(let D=f-1;D>=0;D--){let M=D/f,R=p*Math.cos(M*Math.PI/2),U=m*Math.sin(M*Math.PI/2)+_;for(let I=0,q=H.length;I<q;I++){let z=X(H[I],Z[I],U);me(z.x,z.y,u+R)}for(let I=0,q=G.length;I<q;I++){let z=G[I];pe=de[I];for(let V=0,ie=z.length;V<ie;V++){let ce=X(z[V],pe[V],U);L?me(ce.x,ce.y+v[h-1].y,v[h-1].x+R):me(ce.x,ce.y,u+R)}}}function re(D,M){let R=D.length;for(;--R>=0;){let U=R,I=R-1;I<0&&(I=D.length-1);for(let q=0,z=h+2*f;q<z;q++){let V=B*q,ie=B*(q+1);E(M+U+V,M+I+V,M+I+ie,M+U+ie)}}}function me(D,M,R){l.push(D),l.push(M),l.push(R)}function Se(D,M,R){w(D),w(M),w(R);let U=s.length/3,I=y.generateTopUV(n,s,U-3,U-2,U-1);F(I[0]),F(I[1]),F(I[2])}function E(D,M,R,U){w(D),w(M),w(U),w(M),w(R),w(U);let I=s.length/3,q=y.generateSideWallUV(n,s,I-6,I-3,I-2,I-1);F(q[0]),F(q[1]),F(q[3]),F(q[1]),F(q[2]),F(q[3])}function w(D){s.push(l[3*D+0]),s.push(l[3*D+1]),s.push(l[3*D+2])}function F(D){r.push(D.x),r.push(D.y)}(function(){let D=s.length/3;if(d){let M=0,R=B*M;for(let U=0;U<ne;U++){let I=fe[U];Se(I[2]+R,I[1]+R,I[0]+R)}M=h+2*f,R=B*M;for(let U=0;U<ne;U++){let I=fe[U];Se(I[0]+R,I[1]+R,I[2]+R)}}else{for(let M=0;M<ne;M++){let R=fe[M];Se(R[2],R[1],R[0])}for(let M=0;M<ne;M++){let R=fe[M];Se(R[0]+B*h,R[1]+B*h,R[2]+B*h)}}n.addGroup(D,s.length/3-D,0)})(),function(){let D=s.length/3,M=0;re(H,M),M+=H.length;for(let R=0,U=G.length;R<U;R++){let I=G[R];re(I,M),M+=I.length}n.addGroup(D,s.length/3-D,1)}()}this.setAttribute("position",new ye(s,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n,s){if(s.shapes=[],Array.isArray(t))for(let r=0,a=t.length;r<a;r++){let o=t[r];s.shapes.push(o.uuid)}else s.shapes.push(t.uuid);return s.options=Object.assign({},n),n.extrudePath!==void 0&&(s.options.extrudePath=n.extrudePath.toJSON()),s}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ko[s.type]().fromJSON(s)),new i(n,e.options)}},Vg={generateTopUV:function(i,e,t,n,s){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new ee(r,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*s],p=e[3*s+1],m=e[3*s+2],_=e[3*r],f=e[3*r+1],g=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-u),new ee(d,1-m),new ee(_,1-g)]:[new ee(o,1-l),new ee(h,1-u),new ee(p,1-m),new ee(f,1-g)]}},Qs=class i extends Fi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Go=class i extends Ye{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ue(s,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new A,d=new ee,p=new A,m=new A,_=new A,f=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:f=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-f,p.z=0*g,m.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(m)}for(let y=0;y<=t;y++){let v=n+y*h*s,x=Math.sin(v),S=Math.cos(v);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*x,u.y=e[b].y,u.z=e[b].x*S,a.push(u.x,u.y,u.z),d.x=y/t,d.y=b/(e.length-1),o.push(d.x,d.y);let C=l[3*b+0]*x,L=l[3*b+1],P=l[3*b+0]*S;c.push(C,L,P)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let x=v+y*e.length,S=x,b=x+e.length,C=x+e.length+1,L=x+1;r.push(S,b,L),r.push(C,L,b)}this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("uv",new ye(o,2)),this.setAttribute("normal",new ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},er=class i extends Fi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$e=class i extends Ye{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],_=[],f=[];for(let g=0;g<h;g++){let y=g*d-a;for(let v=0;v<c;v++){let x=v*u-r;m.push(x,-y,0),_.push(0,0,1),f.push(v/o),f.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let v=y+c*g,x=y+c*(g+1),S=y+1+c*(g+1),b=y+1+c*g;p.push(v,x,b),p.push(x,S,b)}this.setIndex(p),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Vo=class i extends Ye{constructor(e=.5,t=1,n=32,s=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(s=Math.max(1,s)),p=new A,m=new ee;for(let _=0;_<=s;_++){for(let f=0;f<=n;f++){let g=r+f/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let _=0;_<s;_++){let f=_*(n+1);for(let g=0;g<n;g++){let y=g+f,v=y,x=y+n+1,S=y+n+2,b=y+1;o.push(v,x,b),o.push(x,S,b)}}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},tr=class i extends Ye{constructor(e=new hs([new ee(0,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=s.length/3,d=h.extractPoints(t),p=d.shape,m=d.holes;Gn.isClockWise(p)===!1&&(p=p.reverse());for(let f=0,g=m.length;f<g;f++){let y=m[f];Gn.isClockWise(y)===!0&&(m[f]=y.reverse())}let _=Gn.triangulateShape(p,m);for(let f=0,g=m.length;f<g;f++){let y=m[f];p=p.concat(y)}for(let f=0,g=p.length;f<g;f++){let y=p[f];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let f=0,g=_.length;f<g;f++){let y=_[f],v=y[0]+u,x=y[1]+u,S=y[2]+u;n.push(v,x,S),l+=3}}this.setIndex(n),this.setAttribute("position",new ye(s,3)),this.setAttribute("normal",new ye(r,3)),this.setAttribute("uv",new ye(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(t,n){if(n.shapes=[],Array.isArray(t))for(let s=0,r=t.length;s<r;s++){let a=t[s];n.shapes.push(a.uuid)}else n.shapes.push(t.uuid);return n}(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}},qn=class i extends Ye{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,d=new A,p=[],m=[],_=[],f=[];for(let g=0;g<=n;g++){let y=[],v=g/n,x=0;g===0&&a===0?x=.5/t:g===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let b=S/t;u.x=-e*Math.cos(s+b*r)*Math.sin(a+v*o),u.y=e*Math.cos(a+v*o),u.z=e*Math.sin(s+b*r)*Math.sin(a+v*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),f.push(b+x,1-v),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let v=h[g][y+1],x=h[g][y],S=h[g+1][y],b=h[g+1][y+1];(g!==0||a>0)&&p.push(v,x,b),(g!==n-1||l<Math.PI)&&p.push(x,S,b)}this.setIndex(p),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Wo=class i extends Fi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Xo=class i extends Ye{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let m=0;m<=s;m++){let _=m/s*r,f=p/n*Math.PI*2;u.x=(e+t*Math.cos(f))*Math.cos(_),u.y=(e+t*Math.cos(f))*Math.sin(_),u.z=t*Math.sin(f),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=s;m++){let _=(s+1)*p+m-1,f=(s+1)*(p-1)+m-1,g=(s+1)*(p-1)+m,y=(s+1)*p+m;a.push(_,f,y),a.push(f,g,y)}this.setIndex(a),this.setAttribute("position",new ye(o,3)),this.setAttribute("normal",new ye(l,3)),this.setAttribute("uv",new ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},jo=class i extends Ye{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new A,d=new A,p=new A,m=new A,_=new A,f=new A,g=new A;for(let v=0;v<=n;++v){let x=v/n*r*Math.PI*2;y(x,r,a,e,p),y(x+.01,r,a,e,m),f.subVectors(m,p),g.addVectors(m,p),_.crossVectors(f,g),g.crossVectors(_,f),_.normalize(),g.normalize();for(let S=0;S<=s;++S){let b=S/s*Math.PI*2,C=-t*Math.cos(b),L=t*Math.sin(b);u.x=p.x+(C*g.x+L*_.x),u.y=p.y+(C*g.y+L*_.y),u.z=p.z+(C*g.z+L*_.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(v/n),h.push(S/s)}}for(let v=1;v<=n;v++)for(let x=1;x<=s;x++){let S=(s+1)*(v-1)+(x-1),b=(s+1)*v+(x-1),C=(s+1)*v+x,L=(s+1)*(v-1)+x;o.push(S,b,L),o.push(b,C,L)}function y(v,x,S,b,C){let L=Math.cos(v),P=Math.sin(v),k=S/x*v,G=Math.cos(k);C.x=b*(2+G)*.5*L,C.y=b*(2+G)*P*.5,C.z=b*Math.sin(k)*.5}this.setIndex(o),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Yo=class i extends Ye{constructor(e=new na(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new ee,h=new A,u=[],d=[],p=[],m=[];function _(f){h=e.getPointAt(f/t,h);let g=a.normals[f],y=a.binormals[f];for(let v=0;v<=s;v++){let x=v/s*Math.PI*2,S=Math.sin(x),b=-Math.cos(x);l.x=b*g.x+S*y.x,l.y=b*g.y+S*y.y,l.z=b*g.z+S*y.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let f=0;f<t;f++)_(f);_(r===!1?t:0),function(){for(let f=0;f<=t;f++)for(let g=0;g<=s;g++)c.x=f/t,c.y=g/s,p.push(c.x,c.y)}(),function(){for(let f=1;f<=t;f++)for(let g=1;g<=s;g++){let y=(s+1)*(f-1)+(g-1),v=(s+1)*f+(g-1),x=(s+1)*f+g,S=(s+1)*(f-1)+g;m.push(y,v,S),m.push(v,x,S)}}()})(),this.setIndex(m),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ko[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},qo=class extends Ye{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new A,r=new A;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,m=d+u.count;p<m;p+=3)for(let _=0;_<3;_++){let f=o.getX(p+_),g=o.getX(p+(_+1)%3);s.fromBufferAttribute(a,f),r.fromBufferAttribute(a,g),ip(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),ip(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new ye(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function ip(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var fv=Object.freeze({__proto__:null,BoxGeometry:Ee,CapsuleGeometry:Lo,CircleGeometry:tn,ConeGeometry:Oi,CylinderGeometry:Et,DodecahedronGeometry:Do,EdgesGeometry:No,ExtrudeGeometry:zo,IcosahedronGeometry:Qs,LatheGeometry:Go,OctahedronGeometry:er,PlaneGeometry:$e,PolyhedronGeometry:Fi,RingGeometry:Vo,ShapeGeometry:tr,SphereGeometry:qn,TetrahedronGeometry:Wo,TorusGeometry:Xo,TorusKnotGeometry:jo,TubeGeometry:Yo,WireframeGeometry:qo});var Ze=class extends vi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var $o=class extends vi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zo=class extends vi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _o(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jc,endingEnd:Jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qc:r=e,o=2*t-n;break;case eh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Qc:a=e,l=2*n-t;break;case eh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),_=m*m,f=_*m,g=-d*f+2*d*_-d*m,y=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*m+1,v=(-1-p)*f+(1.5+p)*_+.5*m,x=p*f-p*_;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+y*a[c+S]+v*a[l+S]+x*a[u+S];return r}},Jo=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Qo=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_o(t,this.TimeBufferType),this.values=_o(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_o(e.times,Array),values:_o(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Br:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case yo:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Br;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return yo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Wg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===yo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let m=t[h+p];if(m!==t[u+p]||m!==t[d+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};on.prototype.ValueTypeName="",on.prototype.TimeBufferType=Float32Array,on.prototype.ValueBufferType=Float32Array,on.prototype.DefaultInterpolation=bo;var Di=class extends on{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool",Di.prototype.ValueBufferType=Array,Di.prototype.DefaultInterpolation=Br,Di.prototype.InterpolantFactoryMethodLinear=void 0,Di.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};el.prototype.ValueTypeName="color";var tl=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};tl.prototype.ValueTypeName="number";var nl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)en.slerpFlat(r,0,a,c-o,a,c,l);return r}},la=class extends on{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new nl(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion",la.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends on{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string",Ni.prototype.ValueBufferType=Array,Ni.prototype.DefaultInterpolation=Br,Ni.prototype.InterpolantFactoryMethodLinear=void 0,Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="vector";var sl=class{constructor(e,t,n){let s=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rm=new sl,rl=class{constructor(e){this.manager=e!==void 0?e:rm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};rl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ca=class extends Ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ae(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ha=class extends ca{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ae(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zc=new De,sp=new A,rp=new A,oh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),Zc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zc,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var gv=new De,_v=new A,yv=new A;var ua=class extends $s{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends oh{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},da=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var vv=new De,xv=new De,Mv=new De;var al=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var bv=new A,Sv=new en,wv=new A,Ev=new A,Tv=new A;var Av=new A,Rv=new en,Cv=new A,Pv=new A;var eu="\\[\\]\\.:\\/",Xg=new RegExp("["+eu+"]","g"),Kc="[^"+eu+"]",jg="[^"+eu.replace("\\.","")+"]",Yg=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",Kc)+/(WCOD+)?/.source.replace("WCOD",jg)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc)+"$"),qg=["material","materials","bones","map"],dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(e){let t=Yg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;return void console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e)}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=class{constructor(i,e,t){let n=t||dt.parseTrackName(e);this._targetGroup=i,this._bindings=i.subscribe_(e,n)}getValue(i,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(i,e)}setValue(i,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=t.length;n!==s;++n)t[n].setValue(i,e)}bind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].bind()}unbind(){let i=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=i.length;e!==t;++e)i[e].unbind()}},dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray],dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iv=new Float32Array(1);var Lv=new De;var nr=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Ue(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Dv=new ee;var Nv=new A,Uv=new A,Ov=new A,Fv=new A,Bv=new A,kv=new A,Hv=new A;var zv=new A;var Gv=new A,Vv=new De,Wv=new De;var Xv=new A,jv=new Ae,Yv=new Ae;var qv=new A,$v=new A,Zv=new A;var Kv=new A,Jv=new $s;var Qv=new _n;var ex=new A;var pa=class extends Xn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){e!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=e):console.warn("THREE.Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function tu(i,e,t,n){let s=function(r){switch(r){case Zn:case fh:return{byteLength:1,components:1};case ar:case gh:case or:return{byteLength:2,components:1};case vl:case xl:return{byteLength:2,components:4};case fs:case yl:case Ln:return{byteLength:4,components:1};case _h:case yh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}(n);switch(t){case 1021:return i*e;case Ml:case bl:return i*e/s.components*s.byteLength;case 1030:case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case Dn:case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vo}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vo);function Cm(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $g(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}}(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,r),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var Fe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},le={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Kn={basic:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:jt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:jt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:jt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Ae(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:jt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:jt([le.points,le.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:jt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:jt([le.common,le.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:jt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:jt([le.sprite,le.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:jt([le.common,le.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:jt([le.lights,le.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Kn.physical={uniforms:jt([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var Al={r:0,b:0,g:0},vs=new Pn,Zg=new De;function Kg(i,e,t,n,s,r,a){let o=new Ae(0),l,c,h=r===!0?0:1,u=null,d=0,p=null;function m(f){let g=f.isScene===!0?f.background:null;return g&&g.isTexture&&(g=(f.backgroundBlurriness>0?t:e).get(g)),g}function _(f,g){f.getRGB(Al,Jh(i)),n.buffers.color.setClear(Al.r,Al.g,Al.b,g,a)}return{getClearColor:function(){return o},setClearColor:function(f,g=1){o.set(f),h=g,_(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(f){h=f,_(o,h)},render:function(f){let g=!1,y=m(f);y===null?_(o,h):y&&y.isColor&&(_(y,1),g=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(f,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===ga)?(c===void 0&&(c=new J(new Ee(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ys(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,x,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),vs.copy(g.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(vs)),c.material.toneMapped=qe.getTransfer(y.colorSpace)!==at,u===y&&d===y.version&&p===i.toneMapping||(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new J(new $e(2,2),new In({name:"BackgroundMaterial",uniforms:ys(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=qe.getTransfer(y.colorSpace)!==at,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),u===y&&d===y.version&&p===i.toneMapping||(l.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),l.layers.enableAll(),f.unshift(l,l.geometry,l.material,0,0,null))},dispose:function(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}}}function Jg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let y=[],v=[],x=[];for(let S=0;S<t;S++)y[S]=0,v[S]=0,x[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:v,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let y=0,v=g.length;y<v;y++)g[y]=0}function u(g){d(g,0)}function d(g,y){let v=r.newAttributes,x=r.enabledAttributes,S=r.attributeDivisors;v[g]=1,x[g]===0&&(i.enableVertexAttribArray(g),x[g]=1),S[g]!==y&&(i.vertexAttribDivisor(g,y),S[g]=y)}function p(){let g=r.newAttributes,y=r.enabledAttributes;for(let v=0,x=y.length;v<x;v++)y[v]!==g[v]&&(i.disableVertexAttribArray(v),y[v]=0)}function m(g,y,v,x,S,b,C){C===!0?i.vertexAttribIPointer(g,y,v,S,b):i.vertexAttribPointer(g,y,v,x,S,b)}function _(){f(),a=!0,r!==s&&(r=s,o(r.object))}function f(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(g,y,v,x,S){let b=!1,C=function(L,P,k){let G=k.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let Y=O[P.id];Y===void 0&&(Y={},O[P.id]=Y);let H=Y[G];return H===void 0&&(H=c(i.createVertexArray()),Y[G]=H),H}(x,v,y);r!==C&&(r=C,o(r.object)),b=function(L,P,k,G){let O=r.attributes,Y=P.attributes,H=0,X=k.getAttributes();for(let B in X)if(X[B].location>=0){let K=O[B],Z=Y[B];if(Z===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor)),K===void 0||K.attribute!==Z||Z&&K.data!==Z.data)return!0;H++}return r.attributesNum!==H||r.index!==G}(g,x,v,S),b&&function(L,P,k,G){let O={},Y=P.attributes,H=0,X=k.getAttributes();for(let B in X)if(X[B].location>=0){let K=Y[B];K===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(K=L.instanceColor));let Z={};Z.attribute=K,K&&K.data&&(Z.data=K.data),O[B]=Z,H++}r.attributes=O,r.attributesNum=H,r.index=G}(g,x,v,S),S!==null&&e.update(S,i.ELEMENT_ARRAY_BUFFER),(b||a)&&(a=!1,function(L,P,k,G){h();let O=G.attributes,Y=k.getAttributes(),H=P.defaultAttributeValues;for(let X in Y){let B=Y[X];if(B.location>=0){let K=O[X];if(K===void 0&&(X==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),X==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let Z=K.normalized,de=K.itemSize,pe=e.get(K);if(pe===void 0)continue;let fe=pe.buffer,be=pe.type,ne=pe.bytesPerElement,ae=be===i.INT||be===i.UNSIGNED_INT||K.gpuType===yl;if(K.isInterleavedBufferAttribute){let re=K.data,me=re.stride,Se=K.offset;if(re.isInstancedInterleavedBuffer){for(let E=0;E<B.locationSize;E++)d(B.location+E,re.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let E=0;E<B.locationSize;E++)u(B.location+E);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let E=0;E<B.locationSize;E++)m(B.location+E,de/B.locationSize,be,Z,me*ne,(Se+de/B.locationSize*E)*ne,ae)}else{if(K.isInstancedBufferAttribute){for(let re=0;re<B.locationSize;re++)d(B.location+re,K.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let re=0;re<B.locationSize;re++)u(B.location+re);i.bindBuffer(i.ARRAY_BUFFER,fe);for(let re=0;re<B.locationSize;re++)m(B.location+re,de/B.locationSize,be,Z,de*ne,de/B.locationSize*re*ne,ae)}}else if(H!==void 0){let Z=H[X];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(B.location,Z);break;case 3:i.vertexAttrib3fv(B.location,Z);break;case 4:i.vertexAttrib4fv(B.location,Z);break;default:i.vertexAttrib1fv(B.location,Z)}}}}p()}(g,y,v,x),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:_,resetDefaultState:f,dispose:function(){_();for(let g in n){let y=n[g];for(let v in y){let x=y[v];for(let S in x)l(x[S].object),delete x[S];delete y[v]}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let y=n[g.id];for(let v in y){let x=y[v];for(let S in x)l(x[S].object),delete x[S];delete y[v]}delete n[g.id]},releaseStatesOfProgram:function(g){for(let y in n){let v=n[y];if(v[g.id]===void 0)continue;let x=v[g.id];for(let S in x)l(x[S].object),delete x[S];delete v[g.id]}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Qg(i,e,t){let n;function s(r,a,o){o!==0&&(i.drawArraysInstanced(n,r,a,o),t.update(a,n,o))}this.setMode=function(r){n=r},this.render=function(r,a){i.drawArrays(n,r,a),t.update(a,n,1)},this.renderInstances=s,this.renderMultiDraw=function(r,a,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,a,0,o);let l=0;for(let c=0;c<o;c++)l+=a[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(r,a,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)s(r[h],a[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,r,0,a,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=a[u]*l[u];t.update(h,n,1)}}}function e0(i,e,t,n){let s;function r(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.logarithmicDepthBuffer===!0,c=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),u=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS);return{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(d){return d===Dn||n.convert(d)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(d){let p=d===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Zn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&d!==Ln&&!p)},precision:a,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:h,maxVertexTextures:u,maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),vertexTextures:u>0,maxSamples:i.getParameter(i.MAX_SAMPLES)}}function t0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new gn,o=new Ne,l={value:null,needsUpdate:!1};function c(h,u,d,p){let m=h!==null?h.length:0,_=null;if(m!==0){if(_=l.value,p!==!0||_===null){let f=d+4*m,g=u.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<f)&&(_=new Float32Array(f));for(let y=0,v=d;y!==m;++y,v+=4)a.copy(h[y]).applyMatrix4(g,o),a.normal.toArray(_,v),_[v+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,_}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,m=h.clipIntersection,_=h.clipShadows,f=i.get(h);if(!s||p===null||p.length===0||r&&!_)r?c(null):function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}();else{let g=r?0:n,y=4*g,v=f.clippingState||null;l.value=v,v=c(p,u,y,d);for(let x=0;x!==y;++x)v[x]=t[x];f.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=g}}}function n0(i){let e=new WeakMap;function t(s,r){return r===fl?s.mapping=rr:r===gl&&(s.mapping=ps),s}function n(s){let r=s.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping;if(r===fl||r===gl){if(e.has(s))return t(e.get(s).texture,s.mapping);{let a=s.image;if(a&&a.height>0){let o=new Ao(a.height);return o.fromEquirectangularTexture(i,s),e.set(s,o),s.addEventListener("dispose",n),t(o.texture,s.mapping)}return null}}}return s},dispose:function(){e=new WeakMap}}}var am=[.125,.215,.35,.446,.526,.582],xa=20,nu=new ua,om=new Ae,iu=null,su=0,ru=0,au=!1,Ms=(1+Math.sqrt(5))/2,hr=1/Ms,lm=[new A(-Ms,hr,0),new A(Ms,hr,0),new A(-hr,0,Ms),new A(hr,0,Ms),new A(0,Ms,-hr),new A(0,Ms,hr),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],i0=new A,Pl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=i0}=r;iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=um(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(iu,su,ru),this._renderer.xr.enabled=au,e.scissorTest=!1,Rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rr||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),iu=this._renderer.getRenderTarget(),su=this._renderer.getActiveCubeFace(),ru=this._renderer.getActiveMipmapLevel(),au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wn,minFilter:Wn,generateMipmaps:!1,type:or,format:Dn,colorSpace:os,depthBuffer:!1},s=cm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cm(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(a){let o=[],l=[],c=[],h=a,u=a-4+1+am.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);l.push(p);let m=1/p;d>a-4?m=am[d-a+4-1]:d===0&&(m=0),c.push(m);let _=1/(p-2),f=-_,g=1+_,y=[f,f,g,f,g,g,f,f,g,g,f,g],v=6,x=6,S=3,b=2,C=1,L=new Float32Array(S*x*v),P=new Float32Array(b*x*v),k=new Float32Array(C*x*v);for(let O=0;O<v;O++){let Y=O%3*2/3-1,H=O>2?0:-1,X=[Y,H,0,Y+2/3,H,0,Y+2/3,H+1,0,Y,H,0,Y+2/3,H+1,0,Y,H+1,0];L.set(X,S*x*O),P.set(y,b*x*O);let B=[O,O,O,O,O,O];k.set(B,C*x*O)}let G=new Ye;G.setAttribute("position",new Xt(L,S)),G.setAttribute("uv",new Xt(P,b)),G.setAttribute("faceIndex",new Xt(k,C)),o.push(G),h>4&&h--}return{lodPlanes:o,sizeLods:l,sigmas:c}}(r)),this._blurMaterial=function(a,o,l){let c=new Float32Array(xa),h=new A(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:xa,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}(r,e,t)}return s}_compileMaterial(e){let t=new J(this._lodPlanes[0],e);this._renderer.compile(t,nu)}_sceneToCubeUV(e,t,n,s,r){let a=new Wt(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(om),c.toneMapping=xi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));let d=new ut({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),p=new J(new Ee,d),m=!1,_=e.background;_?_.isColor&&(d.color.copy(_),e.background=null,m=!0):(d.color.copy(om),m=!0);for(let f=0;f<6;f++){let g=f%3;g===0?(a.up.set(0,o[f],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+l[f],r.y,r.z)):g===1?(a.up.set(0,0,o[f]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+l[f],r.z)):(a.up.set(0,o[f],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+l[f]));let y=this._cubeSize;Rl(s,g*y,f>2?y:0,y,y),c.setRenderTarget(s),m&&c.render(p,a),c.render(e,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=u,c.autoClear=h,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===rr||e.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=um()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new J(this._lodPlanes[0],r);r.uniforms.envMap.value=e;let o=this._cubeSize;Rl(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(a,nu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lm[(s-r-1)%lm.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=new J(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,m=r/p,_=isFinite(r)?1+Math.floor(3*m):xa;_>xa&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to 20`);let f=[],g=0;for(let x=0;x<xa;++x){let S=x/m,b=Math.exp(-S*S/2);f.push(b),x===0?g+=b:x<_&&(g+=2*b)}for(let x=0;x<f.length;x++)f[x]=f[x]/g;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:y}=this;u.dTheta.value=p,u.mipInt.value=y-n;let v=this._sizeLods[s];Rl(t,3*v*(s>y-4?s-y+4:0),4*(this._cubeSize-v),3*v,2*v),l.setRenderTarget(t),l.render(h,nu)}};function cm(i,e,t){let n=new jn(i,e,t);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Rl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function hm(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function um(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function gu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function s0(i){let e=new WeakMap,t=null;function n(s){let r=s.target;r.removeEventListener("dispose",n);let a=e.get(r);a!==void 0&&(e.delete(r),a.dispose())}return{get:function(s){if(s&&s.isTexture){let r=s.mapping,a=r===fl||r===gl,o=r===rr||r===ps;if(a||o){let l=e.get(s),c=l!==void 0?l.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==c)return t===null&&(t=new Pl(i)),l=a?t.fromEquirectangular(s,l):t.fromCubemap(s,l),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),l.texture;if(l!==void 0)return l.texture;{let h=s.image;return a&&h&&h.height>0||o&&h&&function(u){let d=0,p=6;for(let m=0;m<p;m++)u[m]!==void 0&&d++;return d===p}(h)?(t===null&&(t=new Pl(i)),l=a?t.fromEquirectangular(s):t.fromCubemap(s),l.texture.pmremVersion=s.pmremVersion,e.set(s,l),s.addEventListener("dispose",n),l.texture):null}}}return s},dispose:function(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}}}function r0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function a0(i,e,t,n){let s={},r=new WeakMap;function a(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",a),delete s[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(h!==null){let _=h.array;d=h.version;for(let f=0,g=_.length;f<g;f+=3){let y=_[f+0],v=_[f+1],x=_[f+2];c.push(y,v,v,x,x,y)}}else{if(u===void 0)return;{let _=u.array;d=u.version;for(let f=0,g=_.length/3-1;f<g;f+=3){let y=f+0,v=f+1,x=f+2;c.push(y,v,v,x,x,y)}}}let p=new(Kh(c)?Xr:Wr)(c,1);p.version=d;let m=r.get(l);m&&e.remove(m),r.set(l,p)}return{get:function(l,c){return s[c.id]===!0||(c.addEventListener("dispose",a),s[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],i.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function o0(i,e,t){let n,s,r;function a(o,l,c){c!==0&&(i.drawElementsInstanced(n,l,s,o*r,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,l){i.drawElements(n,l,s,o*r),t.update(l,n,1)},this.renderInstances=a,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,s,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)a(o[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,s,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function l0(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",n)}}}}function c0(i,e,t){let n=new WeakMap,s=new pt;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){let L=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],y=0;d===!0&&(y=1),p===!0&&(y=2),m===!0&&(y=3);let v=a.attributes.position.count*y,x=1;v>e.maxTextureSize&&(x=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*x*4*h),b=new Gr(S,v,x,h);b.type=Ln,b.needsUpdate=!0;let C=4*y;for(let P=0;P<h;P++){let k=_[P],G=f[P],O=g[P],Y=v*x*4*P;for(let H=0;H<k.count;H++){let X=H*C;d===!0&&(s.fromBufferAttribute(k,H),S[Y+X+0]=s.x,S[Y+X+1]=s.y,S[Y+X+2]=s.z,S[Y+X+3]=0),p===!0&&(s.fromBufferAttribute(G,H),S[Y+X+4]=s.x,S[Y+X+5]=s.y,S[Y+X+6]=s.z,S[Y+X+7]=0),m===!0&&(s.fromBufferAttribute(O,H),S[Y+X+8]=s.x,S[Y+X+9]=s.y,S[Y+X+10]=s.z,S[Y+X+11]=O.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new ee(v,x)},n.set(a,u),a.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];let p=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function h0(i,e,t,n){let s=new WeakMap;function r(a){let o=a.target;o.removeEventListener("dispose",r),t.remove(o.instanceMatrix),o.instanceColor!==null&&t.remove(o.instanceColor)}return{update:function(a){let o=n.render.frame,l=a.geometry,c=e.get(a,l);if(s.get(c)!==o&&(e.update(c),s.set(c,o)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),s.get(a)!==o&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,o))),a.isSkinnedMesh){let h=a.skeleton;s.get(h)!==o&&(h.update(),s.set(h,o))}return c},dispose:function(){s=new WeakMap}}}var Pm=new Jt,dm=new Kr(1,1),Im=new Gr,Lm=new Eo,Dm=new jr,pm=[],mm=[],fm=new Float32Array(16),gm=new Float32Array(9),_m=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pm[s];if(r===void 0&&(r=new Float32Array(s),pm[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ll(i,e){let t=mm[e];t===void 0&&(t=new Int32Array(e),mm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Rt(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Rt(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Rt(t,e)}}function f0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;_m.set(n),i.uniformMatrix2fv(this.addr,!1,_m),Rt(t,n)}}function g0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;gm.set(n),i.uniformMatrix3fv(this.addr,!1,gm),Rt(t,n)}}function _0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(At(t,n))return;fm.set(n),i.uniformMatrix4fv(this.addr,!1,fm),Rt(t,n)}}function y0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function v0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Rt(t,e)}}function x0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Rt(t,e)}}function M0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Rt(t,e)}}function b0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Rt(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Rt(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Rt(t,e)}}function T0(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),this.type===i.SAMPLER_2D_SHADOW?(dm.compareFunction=$h,r=dm):r=Pm,t.setTexture2D(e||r,s)}function A0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lm,s)}function R0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Dm,s)}function C0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Im,s)}function P0(i,e){i.uniform1fv(this.addr,e)}function I0(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function L0(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function D0(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function N0(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function U0(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function O0(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function F0(i,e){i.uniform1iv(this.addr,e)}function B0(i,e){i.uniform2iv(this.addr,e)}function k0(i,e){i.uniform3iv(this.addr,e)}function H0(i,e){i.uniform4iv(this.addr,e)}function z0(i,e){i.uniform1uiv(this.addr,e)}function G0(i,e){i.uniform2uiv(this.addr,e)}function V0(i,e){i.uniform3uiv(this.addr,e)}function W0(i,e){i.uniform4uiv(this.addr,e)}function X0(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Pm,r[a])}function j0(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lm,r[a])}function Y0(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Dm,r[a])}function q0(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Im,r[a])}var lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(s){switch(s){case 5126:return u0;case 35664:return d0;case 35665:return p0;case 35666:return m0;case 35674:return f0;case 35675:return g0;case 35676:return _0;case 5124:case 35670:return y0;case 35667:case 35671:return v0;case 35668:case 35672:return x0;case 35669:case 35673:return M0;case 5125:return b0;case 36294:return S0;case 36295:return w0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return C0}}(t.type)}},cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(s){switch(s){case 5126:return P0;case 35664:return I0;case 35665:return L0;case 35666:return D0;case 35674:return N0;case 35675:return U0;case 35676:return O0;case 5124:case 35670:return F0;case 35667:case 35671:return B0;case 35668:case 35672:return k0;case 35669:case 35673:return H0;case 5125:return z0;case 36294:return G0;case 36295:return V0;case 36296:return W0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return Y0;case 36289:case 36303:case 36311:case 36292:return q0}}(t.type)}},hu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ou=/(\w+)(\])?(\[|\.)?/g;function ym(i,e){i.seq.push(e),i.map[e.id]=e}function $0(i,e,t){let n=i.name,s=n.length;for(ou.lastIndex=0;;){let r=ou.exec(n),a=ou.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===s){ym(t,c===void 0?new lu(o,i,e):new cu(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new hu(o),ym(t,h)),t=h}}}var ur=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s);$0(r,e.getUniformLocation(t,r.name),this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function vm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Z0=0,xm=new Ne;function Mm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let m=p+1;h.push(`${m===l?">":" "} ${m}: ${c[p]}`)}return h.join(`
`)}(i.getShaderSource(e),a)}return s}function K0(i,e){let t=function(n){qe._getMatrix(xm,qe.workingColorSpace,n);let s=`mat3( ${xm.elements.map(r=>r.toFixed(4))} )`;switch(qe.getTransfer(n)){case kr:return[s,"LinearTransferOETF"];case at:return[s,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[s,"LinearTransferOETF"]}}(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function J0(i,e){let t;switch(e){case Ip:t="Linear";break;case Lp:t="Reinhard";break;case Dp:t="Cineon";break;case Np:t="ACESFilmic";break;case Op:t="AgX";break;case Fp:t="Neutral";break;case Up:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cl=new A;function Q0(){return qe.getLuminanceCoefficients(Cl),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Cl.x.toFixed(4)}, ${Cl.y.toFixed(4)}, ${Cl.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ma(i){return i!==""}function bm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var e_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(i){return i.replace(e_,n_)}var t_=new Map;function n_(i,e){let t=Fe[e];if(t===void 0){let n=t_.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return uu(t)}var i_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(i){return i.replace(i_,s_)}function s_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Em(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function r_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=function(G){let O="SHADOWMAP_TYPE_BASIC";return G.shadowMapType===hh?O="SHADOWMAP_TYPE_PCF":G.shadowMapType===ol?O="SHADOWMAP_TYPE_PCF_SOFT":G.shadowMapType===$n&&(O="SHADOWMAP_TYPE_VSM"),O}(t),c=function(G){let O="ENVMAP_TYPE_CUBE";if(G.envMap)switch(G.envMapMode){case rr:case ps:O="ENVMAP_TYPE_CUBE";break;case ga:O="ENVMAP_TYPE_CUBE_UV"}return O}(t),h=function(G){let O="ENVMAP_MODE_REFLECTION";return G.envMap&&G.envMapMode===ps&&(O="ENVMAP_MODE_REFRACTION"),O}(t),u=function(G){let O="ENVMAP_BLENDING_NONE";if(G.envMap)switch(G.combine){case Rp:O="ENVMAP_BLENDING_MULTIPLY";break;case Cp:O="ENVMAP_BLENDING_MIX";break;case Pp:O="ENVMAP_BLENDING_ADD"}return O}(t),d=function(G){let O=G.envMapCubeUVHeight;if(O===null)return null;let Y=Math.log2(O)-2,H=1/O;return{texelWidth:1/(3*Math.max(Math.pow(2,Y),112)),texelHeight:H,maxMip:Y}}(t),p=function(G){return[G.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",G.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}(t),m=function(G){let O=[];for(let Y in G){let H=G[Y];H!==!1&&O.push("#define "+Y+" "+H)}return O.join(`
`)}(r),_=s.createProgram(),f,g,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ma).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ma).join(`
`),g.length>0&&(g+=`
`)):(f=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),g=[Em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Fe.tonemapping_pars_fragment:"",t.toneMapping!==xi?J0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,K0("linearToOutputTexel",t.outputColorSpace),Q0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),a=uu(a),a=bm(a,t),a=Sm(a,t),o=uu(o),o=bm(o,t),o=Sm(o,t),a=wm(a),o=wm(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=y+f+a,x=y+g+o,S=vm(s,s.VERTEX_SHADER,v),b=vm(s,s.FRAGMENT_SHADER,x);function C(G){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",Y=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(b)||"",X=O.trim(),B=Y.trim(),K=H.trim(),Z=!0,de=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,S,b);else{let pe=Mm(s,S,"vertex"),fe=Mm(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+G.name+`
Material Type: `+G.type+`

Program Info Log: `+X+`
`+pe+`
`+fe)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):B!==""&&K!==""||(de=!1);de&&(G.diagnostics={runnable:Z,programLog:X,vertexShader:{log:B,prefix:f},fragmentShader:{log:K,prefix:g}})}s.deleteShader(S),s.deleteShader(b),L=new ur(s,_),P=function(O,Y){let H={},X=O.getProgramParameter(Y,O.ACTIVE_ATTRIBUTES);for(let B=0;B<X;B++){let K=O.getActiveAttrib(Y,B),Z=K.name,de=1;K.type===O.FLOAT_MAT2&&(de=2),K.type===O.FLOAT_MAT3&&(de=3),K.type===O.FLOAT_MAT4&&(de=4),H[Z]={type:K.type,location:O.getAttribLocation(Y,Z),locationSize:de}}return H}(s,_)}let L,P;s.attachShader(_,S),s.attachShader(_,b),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_),this.getUniforms=function(){return L===void 0&&C(this),L},this.getAttributes=function(){return P===void 0&&C(this),P};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(_,37297)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Z0++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=b,this}var a_=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pu(e),t.set(e,n)),n}},pu=class{constructor(e){this.id=a_++,this.code=e,this.usedTimes=0}};function o_(i,e,t,n,s,r,a){let o=new Vr,l=new du,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(f){return c.add(f),f===0?"uv":`uv${f}`}return{getParameters:function(f,g,y,v,x){let S=v.fog,b=x.geometry,C=f.isMeshStandardMaterial?v.environment:null,L=(f.isMeshStandardMaterial?t:e).get(f.envMap||C),P=L&&L.mapping===ga?L.image.height:null,k=m[f.type];f.precision!==null&&(p=s.getMaxPrecision(f.precision),p!==f.precision&&console.warn("THREE.WebGLProgram.getParameters:",f.precision,"not supported, using",p,"instead."));let G=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,O=G!==void 0?G.length:0,Y,H,X,B,K=0;if(b.morphAttributes.position!==void 0&&(K=1),b.morphAttributes.normal!==void 0&&(K=2),b.morphAttributes.color!==void 0&&(K=3),k){let kt=Kn[k];Y=kt.vertexShader,H=kt.fragmentShader}else Y=f.vertexShader,H=f.fragmentShader,l.update(f),X=l.getVertexShaderID(f),B=l.getFragmentShaderID(f);let Z=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),pe=x.isInstancedMesh===!0,fe=x.isBatchedMesh===!0,be=!!f.map,ne=!!f.matcap,ae=!!L,re=!!f.aoMap,me=!!f.lightMap,Se=!!f.bumpMap,E=!!f.normalMap,w=!!f.displacementMap,F=!!f.emissiveMap,D=!!f.metalnessMap,M=!!f.roughnessMap,R=f.anisotropy>0,U=f.clearcoat>0,I=f.dispersion>0,q=f.iridescence>0,z=f.sheen>0,V=f.transmission>0,ie=R&&!!f.anisotropyMap,ce=U&&!!f.clearcoatMap,se=U&&!!f.clearcoatNormalMap,ge=U&&!!f.clearcoatRoughnessMap,xe=q&&!!f.iridescenceMap,we=q&&!!f.iridescenceThicknessMap,ze=z&&!!f.sheenColorMap,Je=z&&!!f.sheenRoughnessMap,Qe=!!f.specularMap,he=!!f.specularColorMap,Te=!!f.specularIntensityMap,He=V&&!!f.transmissionMap,Bt=V&&!!f.thicknessMap,ve=!!f.gradientMap,nt=!!f.alphaMap,Ge=f.alphaTest>0,vn=!!f.alphaHash,ii=!!f.extensions,N=xi;f.toneMapped&&(Z!==null&&Z.isXRRenderTarget!==!0||(N=i.toneMapping));let Pt={shaderID:k,shaderType:f.type,shaderName:f.name,vertexShader:Y,fragmentShader:H,defines:f.defines,customVertexShaderID:X,customFragmentShaderID:B,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:p,batching:fe,batchingColor:fe&&x._colorsTexture!==null,instancing:pe,instancingColor:pe&&x.instanceColor!==null,instancingMorph:pe&&x.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?i.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:os,alphaToCoverage:!!f.alphaToCoverage,map:be,matcap:ne,envMap:ae,envMapMode:ae&&L.mapping,envMapCubeUVHeight:P,aoMap:re,lightMap:me,bumpMap:Se,normalMap:E,displacementMap:d&&w,emissiveMap:F,normalMapObjectSpace:E&&f.normalMapType===Wp,normalMapTangentSpace:E&&f.normalMapType===Vp,metalnessMap:D,roughnessMap:M,anisotropy:R,anisotropyMap:ie,clearcoat:U,clearcoatMap:ce,clearcoatNormalMap:se,clearcoatRoughnessMap:ge,dispersion:I,iridescence:q,iridescenceMap:xe,iridescenceThicknessMap:we,sheen:z,sheenColorMap:ze,sheenRoughnessMap:Je,specularMap:Qe,specularColorMap:he,specularIntensityMap:Te,transmission:V,transmissionMap:He,thicknessMap:Bt,gradientMap:ve,opaque:f.transparent===!1&&f.blending===ma&&f.alphaToCoverage===!1,alphaMap:nt,alphaTest:Ge,alphaHash:vn,combine:f.combine,mapUv:be&&_(f.map.channel),aoMapUv:re&&_(f.aoMap.channel),lightMapUv:me&&_(f.lightMap.channel),bumpMapUv:Se&&_(f.bumpMap.channel),normalMapUv:E&&_(f.normalMap.channel),displacementMapUv:w&&_(f.displacementMap.channel),emissiveMapUv:F&&_(f.emissiveMap.channel),metalnessMapUv:D&&_(f.metalnessMap.channel),roughnessMapUv:M&&_(f.roughnessMap.channel),anisotropyMapUv:ie&&_(f.anisotropyMap.channel),clearcoatMapUv:ce&&_(f.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&_(f.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&_(f.iridescenceMap.channel),iridescenceThicknessMapUv:we&&_(f.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&_(f.sheenColorMap.channel),sheenRoughnessMapUv:Je&&_(f.sheenRoughnessMap.channel),specularMapUv:Qe&&_(f.specularMap.channel),specularColorMapUv:he&&_(f.specularColorMap.channel),specularIntensityMapUv:Te&&_(f.specularIntensityMap.channel),transmissionMapUv:He&&_(f.transmissionMap.channel),thicknessMapUv:Bt&&_(f.thicknessMap.channel),alphaMapUv:nt&&_(f.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(E||R),vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!b.attributes.uv&&(be||nt),fog:!!S,useFog:f.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:f.flatShading===!0&&f.wireframe===!1,sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:x.isSkinnedMesh===!0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:K,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:N,decodeVideoTexture:be&&f.map.isVideoTexture===!0&&qe.getTransfer(f.map.colorSpace)===at,decodeVideoTextureEmissive:F&&f.emissiveMap.isVideoTexture===!0&&qe.getTransfer(f.emissiveMap.colorSpace)===at,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Tt,flipSided:f.side===cn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:ii&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ii&&f.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Pt.vertexUv1s=c.has(1),Pt.vertexUv2s=c.has(2),Pt.vertexUv3s=c.has(3),c.clear(),Pt},getProgramCacheKey:function(f){let g=[];if(f.shaderID?g.push(f.shaderID):(g.push(f.customVertexShaderID),g.push(f.customFragmentShaderID)),f.defines!==void 0)for(let y in f.defines)g.push(y),g.push(f.defines[y]);return f.isRawShaderMaterial===!1&&(function(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}(g,f),function(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),v.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}(g,f),g.push(i.outputColorSpace)),g.push(f.customProgramCacheKey),g.join()},getUniforms:function(f){let g=m[f.type],y;if(g){let v=Kn[g];y=tm.clone(v.uniforms)}else y=f.uniforms;return y},acquireProgram:function(f,g){let y;for(let v=0,x=h.length;v<x;v++){let S=h[v];if(S.cacheKey===g){y=S,++y.usedTimes;break}}return y===void 0&&(y=new r_(i,g,f,r),h.push(y)),y},releaseProgram:function(f){if(--f.usedTimes===0){let g=h.indexOf(f);h[g]=h[h.length-1],h.pop(),f.destroy()}},releaseShaderCache:function(f){l.remove(f)},programs:h,dispose:function(){l.dispose()}}}function l_(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function c_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Tm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Am(){let i=[],e=0,t=[],n=[],s=[];function r(a,o,l,c,h,u){let d=i[e];return d===void 0?(d={id:a.id,object:a,geometry:o,material:l,groupOrder:c,renderOrder:a.renderOrder,z:h,group:u},i[e]=d):(d.id=a.id,d.object=a,d.geometry=o,d.material=l,d.groupOrder=c,d.renderOrder=a.renderOrder,d.z=h,d.group=u),e++,d}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?n.push(d):l.transparent===!0?s.push(d):t.push(d)},unshift:function(a,o,l,c,h,u){let d=r(a,o,l,c,h,u);l.transmission>0?n.unshift(d):l.transparent===!0?s.unshift(d):t.unshift(d)},finish:function(){for(let a=e,o=i.length;a<o;a++){let l=i[a];if(l.id===null)break;l.id=null,l.object=null,l.geometry=null,l.material=null,l.group=null}},sort:function(a,o){t.length>1&&t.sort(a||c_),n.length>1&&n.sort(o||Tm),s.length>1&&s.sort(o||Tm)}}}function h_(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new Am,i.set(e,[s])):t>=n.length?(s=new Am,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function u_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new Ae};break;case"SpotLight":t={position:new A,direction:new A,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":t={color:new Ae,position:new A,halfWidth:new A,halfHeight:new A}}return i[e.id]=t,t}}}var d_=0;function p_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function m_(i){let e=new u_,t=function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}}(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new A);let s=new A,r=new De,a=new De;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,d=0,p=0,m=0,_=0,f=0,g=0,y=0,v=0,x=0,S=0;o.sort(p_);for(let C=0,L=o.length;C<L;C++){let P=o[C],k=P.color,G=P.intensity,O=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=k.r*G,c+=k.g*G,h+=k.b*G;else if(P.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(P.sh.coefficients[H],G);S++}else if(P.isDirectionalLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,B=t.get(P);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[u]=B,n.directionalShadowMap[u]=Y,n.directionalShadowMatrix[u]=P.shadow.matrix,f++}n.directional[u]=H,u++}else if(P.isSpotLight){let H=e.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(k).multiplyScalar(G),H.distance=O,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,n.spot[p]=H;let X=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,X.updateMatrices(P),P.castShadow&&x++),n.spotLightMatrix[p]=X.matrix,P.castShadow){let B=t.get(P);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[p]=B,n.spotShadowMap[p]=Y,y++}p++}else if(P.isRectAreaLight){let H=e.get(P);H.color.copy(k).multiplyScalar(G),H.halfWidth.set(.5*P.width,0,0),H.halfHeight.set(0,.5*P.height,0),n.rectArea[m]=H,m++}else if(P.isPointLight){let H=e.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){let X=P.shadow,B=t.get(P);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[d]=B,n.pointShadowMap[d]=Y,n.pointShadowMatrix[d]=P.shadow.matrix,g++}n.point[d]=H,d++}else if(P.isHemisphereLight){let H=e.get(P);H.skyColor.copy(P.color).multiplyScalar(G),H.groundColor.copy(P.groundColor).multiplyScalar(G),n.hemi[_]=H,_++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let b=n.hash;b.directionalLength===u&&b.pointLength===d&&b.spotLength===p&&b.rectAreaLength===m&&b.hemiLength===_&&b.numDirectionalShadows===f&&b.numPointShadows===g&&b.numSpotShadows===y&&b.numSpotMaps===v&&b.numLightProbes===S||(n.directional.length=u,n.spot.length=p,n.rectArea.length=m,n.point.length=d,n.hemi.length=_,n.directionalShadow.length=f,n.directionalShadowMap.length=f,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=f,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=y+v-x,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=S,b.directionalLength=u,b.pointLength=d,b.spotLength=p,b.rectAreaLength=m,b.hemiLength=_,b.numDirectionalShadows=f,b.numPointShadows=g,b.numSpotShadows=y,b.numSpotMaps=v,b.numLightProbes=S,n.version=d_++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,m=l.matrixWorldInverse;for(let _=0,f=o.length;_<f;_++){let g=o[_];if(g.isDirectionalLight){let y=n.directional[c];y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),c++}else if(g.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(g.matrixWorld),s.setFromMatrixPosition(g.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(g.isRectAreaLight){let y=n.rectArea[d];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(g.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(.5*g.width,0,0),y.halfHeight.set(0,.5*g.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),d++}else if(g.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(g.matrixWorld),y.position.applyMatrix4(m),h++}else if(g.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(g.matrixWorld),y.direction.transformDirection(m),p++}}},state:n}}function Rm(i){let e=new m_(i),t=[],n=[],s={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){s.camera=r,t.length=0,n.length=0},state:s,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){n.push(r)}}}function f_(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new Rm(i),e.set(t,[r])):n>=s.length?(r=new Rm(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}function g_(i,e,t){let n=new Ui,s=new ee,r=new ee,a=new pt,o=new $o({depthPacking:Gp}),l=new Zo,c={},h=t.maxTextureSize,u={[ir]:cn,[cn]:ir,[Tt]:Tt},d=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new J(m,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let g=this.type;function y(b,C){let L=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new jn(s.x,s.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,L,d,_,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,L,p,_,null)}function v(b,C,L,P){let k=null,G=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(G!==void 0)k=G;else if(k=L.isPointLight===!0?l:o,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let O=k.uuid,Y=C.uuid,H=c[O];H===void 0&&(H={},c[O]=H);let X=H[Y];X===void 0&&(X=k.clone(),H[Y]=X,C.addEventListener("dispose",S)),k=X}return k.visible=C.visible,k.wireframe=C.wireframe,k.side=P===$n?C.shadowSide!==null?C.shadowSide:C.side:C.shadowSide!==null?C.shadowSide:u[C.side],k.alphaMap=C.alphaMap,k.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,k.map=C.map,k.clipShadows=C.clipShadows,k.clippingPlanes=C.clippingPlanes,k.clipIntersection=C.clipIntersection,k.displacementMap=C.displacementMap,k.displacementScale=C.displacementScale,k.displacementBias=C.displacementBias,k.wireframeLinewidth=C.wireframeLinewidth,k.linewidth=C.linewidth,L.isPointLight===!0&&k.isMeshDistanceMaterial===!0&&(i.properties.get(k).light=L),k}function x(b,C,L,P,k){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&k===$n)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let O=e.update(b),Y=b.material;if(Array.isArray(Y)){let H=O.groups;for(let X=0,B=H.length;X<B;X++){let K=H[X],Z=Y[K.materialIndex];if(Z&&Z.visible){let de=v(b,Z,P,k);b.onBeforeShadow(i,b,C,L,O,de,K),i.renderBufferDirect(L,null,O,de,b,K),b.onAfterShadow(i,b,C,L,O,de,K)}}}else if(Y.visible){let H=v(b,Y,P,k);b.onBeforeShadow(i,b,C,L,O,H,null),i.renderBufferDirect(L,null,O,H,b,null),b.onAfterShadow(i,b,C,L,O,H,null)}}let G=b.children;for(let O=0,Y=G.length;O<Y;O++)x(G[O],C,L,P,k)}function S(b){b.target.removeEventListener("dispose",S);for(let C in c){let L=c[C],P=b.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}this.render=function(b,C,L){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;let P=i.getRenderTarget(),k=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Hi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let Y=g!==$n&&this.type===$n,H=g===$n&&this.type!==$n;for(let X=0,B=b.length;X<B;X++){let K=b[X],Z=K.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let de=Z.getFrameExtents();if(s.multiply(de),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/de.x),s.x=r.x*de.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/de.y),s.y=r.y*de.y,Z.mapSize.y=r.y)),Z.map===null||Y===!0||H===!0){let fe=this.type!==$n?{minFilter:Vn,magFilter:Vn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new jn(s.x,s.y,fe),Z.map.texture.name=K.name+".shadowMap",Z.camera.updateProjectionMatrix()}i.setRenderTarget(Z.map),i.clear();let pe=Z.getViewportCount();for(let fe=0;fe<pe;fe++){let be=Z.getViewport(fe);a.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),O.viewport(a),Z.updateMatrices(K,fe),n=Z.getFrustum(),x(C,L,Z.camera,K,this.type)}Z.isPointLightShadow!==!0&&this.type===$n&&y(Z,L),Z.needsUpdate=!1}g=this.type,f.needsUpdate=!1,i.setRenderTarget(P,k,G)}}var __={[ll]:cl,[hl]:pl,[ul]:ml,[fa]:dl,[cl]:ll,[pl]:hl,[ml]:ul,[dl]:fa};function y_(i,e){let t=new function(){let M=!1,R=new pt,U=null,I=new pt(0,0,0,0);return{setMask:function(q){U===q||M||(i.colorMask(q,q,q,q),U=q)},setLocked:function(q){M=q},setClear:function(q,z,V,ie,ce){ce===!0&&(q*=ie,z*=ie,V*=ie),R.set(q,z,V,ie),I.equals(R)===!1&&(i.clearColor(q,z,V,ie),I.copy(R))},reset:function(){M=!1,U=null,I.set(-1,0,0,0)}}},n=new function(){let M=!1,R=!1,U=null,I=null,q=null;return{setReversed:function(z){if(R!==z){let V=e.get("EXT_clip_control");z?V.clipControlEXT(V.LOWER_LEFT_EXT,V.ZERO_TO_ONE_EXT):V.clipControlEXT(V.LOWER_LEFT_EXT,V.NEGATIVE_ONE_TO_ONE_EXT),R=z;let ie=q;q=null,this.setClear(ie)}},getReversed:function(){return R},setTest:function(z){z?ae(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(z){U===z||M||(i.depthMask(z),U=z)},setFunc:function(z){if(R&&(z=__[z]),I!==z){switch(z){case ll:i.depthFunc(i.NEVER);break;case cl:i.depthFunc(i.ALWAYS);break;case hl:i.depthFunc(i.LESS);break;case fa:i.depthFunc(i.LEQUAL);break;case ul:i.depthFunc(i.EQUAL);break;case dl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}I=z}},setLocked:function(z){M=z},setClear:function(z){q!==z&&(R&&(z=1-z),i.clearDepth(z),q=z)},reset:function(){M=!1,U=null,I=null,q=null,R=!1}}},s=new function(){let M=!1,R=null,U=null,I=null,q=null,z=null,V=null,ie=null,ce=null;return{setTest:function(se){M||(se?ae(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(se){R===se||M||(i.stencilMask(se),R=se)},setFunc:function(se,ge,xe){U===se&&I===ge&&q===xe||(i.stencilFunc(se,ge,xe),U=se,I=ge,q=xe)},setOp:function(se,ge,xe){z===se&&V===ge&&ie===xe||(i.stencilOp(se,ge,xe),z=se,V=ge,ie=xe)},setLocked:function(se){M=se},setClear:function(se){ce!==se&&(i.clearStencil(se),ce=se)},reset:function(){M=!1,R=null,U=null,I=null,q=null,z=null,V=null,ie=null,ce=null}}},r=new WeakMap,a=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,f=null,g=null,y=null,v=null,x=new Ae(0,0,0),S=0,b=!1,C=null,L=null,P=null,k=null,G=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,H=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=H>=2);let B=null,K={},Z=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),pe=new pt().fromArray(Z),fe=new pt().fromArray(de);function be(M,R,U,I){let q=new Uint8Array(4),z=i.createTexture();i.bindTexture(M,z),i.texParameteri(M,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(M,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let V=0;V<U;V++)M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?i.texImage3D(R,0,i.RGBA,1,1,I,0,i.RGBA,i.UNSIGNED_BYTE,q):i.texImage2D(R+V,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,q);return z}let ne={};function ae(M){o[M]!==!0&&(i.enable(M),o[M]=!0)}function re(M){o[M]!==!1&&(i.disable(M),o[M]=!1)}ne[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),ae(i.DEPTH_TEST),n.setFunc(fa),w(!1),F(ch),ae(i.CULL_FACE),E(Hi);let me={[sr]:i.FUNC_ADD,[cp]:i.FUNC_SUBTRACT,[hp]:i.FUNC_REVERSE_SUBTRACT};me[up]=i.MIN,me[dp]=i.MAX;let Se={[pp]:i.ZERO,[mp]:i.ONE,[fp]:i.SRC_COLOR,[_p]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[vp]:i.DST_ALPHA,[gp]:i.ONE_MINUS_SRC_COLOR,[yp]:i.ONE_MINUS_SRC_ALPHA,[bp]:i.ONE_MINUS_DST_COLOR,[xp]:i.ONE_MINUS_DST_ALPHA,[wp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Tp]:i.CONSTANT_ALPHA,[Ap]:i.ONE_MINUS_CONSTANT_ALPHA};function E(M,R,U,I,q,z,V,ie,ce,se){if(M!==Hi){if(d===!1&&(ae(i.BLEND),d=!0),M===lp)q=q||R,z=z||U,V=V||I,R===m&&q===g||(i.blendEquationSeparate(me[R],me[q]),m=R,g=q),U===_&&I===f&&z===y&&V===v||(i.blendFuncSeparate(Se[U],Se[I],Se[z],Se[V]),_=U,f=I,y=z,v=V),ie.equals(x)!==!1&&ce===S||(i.blendColor(ie.r,ie.g,ie.b,ce),x.copy(ie),S=ce),p=M,b=!1;else if(M!==p||se!==b){if(m===sr&&g===sr||(i.blendEquation(i.FUNC_ADD),m=sr,g=sr),se)switch(M){case ma:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFunc(i.ONE,i.ONE);break;case dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}else switch(M){case ma:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ph:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",M)}_=null,f=null,y=null,v=null,x.set(0,0,0),S=0,p=M,b=se}}else d===!0&&(re(i.BLEND),d=!1)}function w(M){C!==M&&(M?i.frontFace(i.CW):i.frontFace(i.CCW),C=M)}function F(M){M!==ap?(ae(i.CULL_FACE),M!==L&&(M===ch?i.cullFace(i.BACK):M===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),L=M}function D(M,R,U){M?(ae(i.POLYGON_OFFSET_FILL),k===R&&G===U||(i.polygonOffset(R,U),k=R,G=U)):re(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:ae,disable:re,bindFramebuffer:function(M,R){return l[M]!==R&&(i.bindFramebuffer(M,R),l[M]=R,M===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=R),M===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=R),!0)},drawBuffers:function(M,R){let U=h,I=!1;if(M){U=c.get(R),U===void 0&&(U=[],c.set(R,U));let q=M.textures;if(U.length!==q.length||U[0]!==i.COLOR_ATTACHMENT0){for(let z=0,V=q.length;z<V;z++)U[z]=i.COLOR_ATTACHMENT0+z;U.length=q.length,I=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,I=!0);I&&i.drawBuffers(U)},useProgram:function(M){return u!==M&&(i.useProgram(M),u=M,!0)},setBlending:E,setMaterial:function(M,R){M.side===Tt?re(i.CULL_FACE):ae(i.CULL_FACE);let U=M.side===cn;R&&(U=!U),w(U),M.blending===ma&&M.transparent===!1?E(Hi):E(M.blending,M.blendEquation,M.blendSrc,M.blendDst,M.blendEquationAlpha,M.blendSrcAlpha,M.blendDstAlpha,M.blendColor,M.blendAlpha,M.premultipliedAlpha),n.setFunc(M.depthFunc),n.setTest(M.depthTest),n.setMask(M.depthWrite),t.setMask(M.colorWrite);let I=M.stencilWrite;s.setTest(I),I&&(s.setMask(M.stencilWriteMask),s.setFunc(M.stencilFunc,M.stencilRef,M.stencilFuncMask),s.setOp(M.stencilFail,M.stencilZFail,M.stencilZPass)),D(M.polygonOffset,M.polygonOffsetFactor,M.polygonOffsetUnits),M.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:w,setCullFace:F,setLineWidth:function(M){M!==P&&(Y&&i.lineWidth(M),P=M)},setPolygonOffset:D,setScissorTest:function(M){M?ae(i.SCISSOR_TEST):re(i.SCISSOR_TEST)},activeTexture:function(M){M===void 0&&(M=i.TEXTURE0+O-1),B!==M&&(i.activeTexture(M),B=M)},bindTexture:function(M,R,U){U===void 0&&(U=B===null?i.TEXTURE0+O-1:B);let I=K[U];I===void 0&&(I={type:void 0,texture:void 0},K[U]=I),I.type===M&&I.texture===R||(B!==U&&(i.activeTexture(U),B=U),i.bindTexture(M,R||ne[M]),I.type=M,I.texture=R)},unbindTexture:function(){let M=K[B];M!==void 0&&M.type!==void 0&&(i.bindTexture(M.type,null),M.type=void 0,M.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},updateUBOMapping:function(M,R){let U=a.get(R);U===void 0&&(U=new WeakMap,a.set(R,U));let I=U.get(M);I===void 0&&(I=i.getUniformBlockIndex(R,M.name),U.set(M,I))},uniformBlockBinding:function(M,R){let U=a.get(R).get(M);r.get(R)!==U&&(i.uniformBlockBinding(R,U,M.__bindingPointIndex),r.set(R,U))},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(M){console.error("THREE.WebGLState:",M)}},scissor:function(M){pe.equals(M)===!1&&(i.scissor(M.x,M.y,M.z,M.w),pe.copy(M))},viewport:function(M){fe.equals(M)===!1&&(i.viewport(M.x,M.y,M.z,M.w),fe.copy(M))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),o={},B=null,K={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,m=null,_=null,f=null,g=null,y=null,v=null,x=new Ae(0,0,0),S=0,b=!1,C=null,L=null,P=null,k=null,G=null,pe.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function v_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,w){return p?new OffscreenCanvas(E,w):zr("canvas")}function _(E,w,F){let D=1,M=Se(E);if((M.width>F||M.height>F)&&(D=F/Math.max(M.width,M.height)),D<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let R=Math.floor(D*M.width),U=Math.floor(D*M.height);u===void 0&&(u=m(R,U));let I=w?m(R,U):u;return I.width=R,I.height=U,I.getContext("2d").drawImage(E,0,0,R,U),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+R+"x"+U+")."),I}return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),E}return E}function f(E){return E.generateMipmaps}function g(E){i.generateMipmap(E)}function y(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,w,F,D,M=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let R=w;if(w===i.RED&&(F===i.FLOAT&&(R=i.R32F),F===i.HALF_FLOAT&&(R=i.R16F),F===i.UNSIGNED_BYTE&&(R=i.R8)),w===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(R=i.R8UI),F===i.UNSIGNED_SHORT&&(R=i.R16UI),F===i.UNSIGNED_INT&&(R=i.R32UI),F===i.BYTE&&(R=i.R8I),F===i.SHORT&&(R=i.R16I),F===i.INT&&(R=i.R32I)),w===i.RG&&(F===i.FLOAT&&(R=i.RG32F),F===i.HALF_FLOAT&&(R=i.RG16F),F===i.UNSIGNED_BYTE&&(R=i.RG8)),w===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(R=i.RG8UI),F===i.UNSIGNED_SHORT&&(R=i.RG16UI),F===i.UNSIGNED_INT&&(R=i.RG32UI),F===i.BYTE&&(R=i.RG8I),F===i.SHORT&&(R=i.RG16I),F===i.INT&&(R=i.RG32I)),w===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(R=i.RGB8UI),F===i.UNSIGNED_SHORT&&(R=i.RGB16UI),F===i.UNSIGNED_INT&&(R=i.RGB32UI),F===i.BYTE&&(R=i.RGB8I),F===i.SHORT&&(R=i.RGB16I),F===i.INT&&(R=i.RGB32I)),w===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(R=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(R=i.RGBA16UI),F===i.UNSIGNED_INT&&(R=i.RGBA32UI),F===i.BYTE&&(R=i.RGBA8I),F===i.SHORT&&(R=i.RGBA16I),F===i.INT&&(R=i.RGBA32I)),w===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(R=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(R=i.R11F_G11F_B10F)),w===i.RGBA){let U=M?kr:qe.getTransfer(D);F===i.FLOAT&&(R=i.RGBA32F),F===i.HALF_FLOAT&&(R=i.RGBA16F),F===i.UNSIGNED_BYTE&&(R=U===at?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(R=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(R=i.RGB5_A1)}return R!==i.R16F&&R!==i.R32F&&R!==i.RG16F&&R!==i.RG32F&&R!==i.RGBA16F&&R!==i.RGBA32F||e.get("EXT_color_buffer_float"),R}function x(E,w){let F;return E?w===null||w===fs||w===lr?F=i.DEPTH24_STENCIL8:w===Ln?F=i.DEPTH32F_STENCIL8:w===ar&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fs||w===lr?F=i.DEPTH_COMPONENT24:w===Ln?F=i.DEPTH_COMPONENT32F:w===ar&&(F=i.DEPTH_COMPONENT16),F}function S(E,w){return f(E)===!0||E.isFramebufferTexture&&E.minFilter!==Vn&&E.minFilter!==Wn?Math.log2(Math.max(w.width,w.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?w.mipmaps.length:1}function b(E){let w=E.target;w.removeEventListener("dispose",b),function(F){let D=n.get(F);if(D.__webglInit===void 0)return;let M=F.source,R=d.get(M);if(R){let U=R[D.__cacheKey];U.usedTimes--,U.usedTimes===0&&L(F),Object.keys(R).length===0&&d.delete(M)}n.remove(F)}(w),w.isVideoTexture&&h.delete(w)}function C(E){let w=E.target;w.removeEventListener("dispose",C),function(F){let D=n.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),n.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let R=0;R<6;R++){if(Array.isArray(D.__webglFramebuffer[R]))for(let U=0;U<D.__webglFramebuffer[R].length;U++)i.deleteFramebuffer(D.__webglFramebuffer[R][U]);else i.deleteFramebuffer(D.__webglFramebuffer[R]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[R])}else{if(Array.isArray(D.__webglFramebuffer))for(let R=0;R<D.__webglFramebuffer.length;R++)i.deleteFramebuffer(D.__webglFramebuffer[R]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let R=0;R<D.__webglColorRenderbuffer.length;R++)D.__webglColorRenderbuffer[R]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[R]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let M=F.textures;for(let R=0,U=M.length;R<U;R++){let I=n.get(M[R]);I.__webglTexture&&(i.deleteTexture(I.__webglTexture),a.memory.textures--),n.remove(M[R])}n.remove(F)}(w)}function L(E){let w=n.get(E);i.deleteTexture(w.__webglTexture);let F=E.source;delete d.get(F)[w.__cacheKey],a.memory.textures--}let P=0;function k(E,w){let F=n.get(E);if(E.isVideoTexture&&function(D){let M=a.render.frame;h.get(D)!==M&&(h.set(D,M),D.update())}(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let D=E.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else{if(D.complete!==!1)return void K(F,E,w);console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+w)}let G={[xo]:i.REPEAT,[Xs]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},O={[Vn]:i.NEAREST,[Bp]:i.NEAREST_MIPMAP_NEAREST,[_a]:i.NEAREST_MIPMAP_LINEAR,[Wn]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},Y={[Xp]:i.NEVER,[Kp]:i.ALWAYS,[jp]:i.LESS,[$h]:i.LEQUAL,[Yp]:i.EQUAL,[Zp]:i.GEQUAL,[qp]:i.GREATER,[$p]:i.NOTEQUAL};function H(E,w){if(w.type!==Ln||e.has("OES_texture_float_linear")!==!1||w.magFilter!==Wn&&w.magFilter!==_l&&w.magFilter!==_a&&w.magFilter!==ms&&w.minFilter!==Wn&&w.minFilter!==_l&&w.minFilter!==_a&&w.minFilter!==ms||console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,G[w.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,G[w.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,G[w.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,O[w.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,O[w.minFilter]),w.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Y[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Vn||w.minFilter!==_a&&w.minFilter!==ms||w.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function X(E,w){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,w.addEventListener("dispose",b));let D=w.source,M=d.get(D);M===void 0&&(M={},d.set(D,M));let R=function(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}(w);if(R!==E.__cacheKey){M[R]===void 0&&(M[R]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),M[R].usedTimes++;let U=M[E.__cacheKey];U!==void 0&&(M[E.__cacheKey].usedTimes--,U.usedTimes===0&&L(w)),E.__cacheKey=R,E.__webglTexture=M[R].texture}return F}function B(E,w,F){return Math.floor(Math.floor(E/F)/w)}function K(E,w,F){let D=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(D=i.TEXTURE_3D);let M=X(E,w),R=w.source;t.bindTexture(D,E.__webglTexture,i.TEXTURE0+F);let U=n.get(R);if(R.version!==U.__version||M===!0){t.activeTexture(i.TEXTURE0+F);let I=qe.getPrimaries(qe.workingColorSpace),q=w.colorSpace===gs?null:qe.getPrimaries(w.colorSpace),z=w.colorSpace===gs||I===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,z);let V=_(w.image,!1,s.maxTextureSize);V=me(w,V);let ie=r.convert(w.format,w.colorSpace),ce=r.convert(w.type),se,ge=v(w.internalFormat,ie,ce,w.colorSpace,w.isVideoTexture);H(D,w);let xe=w.mipmaps,we=w.isVideoTexture!==!0,ze=U.__version===void 0||M===!0,Je=R.dataReady,Qe=S(w,V);if(w.isDepthTexture)ge=x(w.format===va,w.type),ze&&(we?t.texStorage2D(i.TEXTURE_2D,1,ge,V.width,V.height):t.texImage2D(i.TEXTURE_2D,0,ge,V.width,V.height,0,ie,ce,null));else if(w.isDataTexture)if(xe.length>0){we&&ze&&t.texStorage2D(i.TEXTURE_2D,Qe,ge,xe[0].width,xe[0].height);for(let he=0,Te=xe.length;he<Te;he++)se=xe[he],we?Je&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,ie,ce,se.data):t.texImage2D(i.TEXTURE_2D,he,ge,se.width,se.height,0,ie,ce,se.data);w.generateMipmaps=!1}else we?(ze&&t.texStorage2D(i.TEXTURE_2D,Qe,ge,V.width,V.height),Je&&function(he,Te,He,Bt){let ve=he.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te.width,Te.height,He,Bt,Te.data);else{ve.sort((N,Pt)=>N.start-Pt.start);let nt=0;for(let N=1;N<ve.length;N++){let Pt=ve[nt],kt=ve[N],gt=Pt.start+Pt.count,ji=B(kt.start,Te.width,4),Yi=B(Pt.start,Te.width,4);kt.start<=gt+1&&ji===Yi&&B(kt.start+kt.count-1,Te.width,4)===ji?Pt.count=Math.max(Pt.count,kt.start+kt.count-Pt.start):(++nt,ve[nt]=kt)}ve.length=nt+1;let Ge=i.getParameter(i.UNPACK_ROW_LENGTH),vn=i.getParameter(i.UNPACK_SKIP_PIXELS),ii=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,Te.width);for(let N=0,Pt=ve.length;N<Pt;N++){let kt=ve[N],gt=Math.floor(kt.start/4),ji=Math.ceil(kt.count/4),Yi=gt%Te.width,vr=Math.floor(gt/Te.width),Aa=ji;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Yi),i.pixelStorei(i.UNPACK_SKIP_ROWS,vr),t.texSubImage2D(i.TEXTURE_2D,0,Yi,vr,Aa,1,He,Bt,Te.data)}he.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ge),i.pixelStorei(i.UNPACK_SKIP_PIXELS,vn),i.pixelStorei(i.UNPACK_SKIP_ROWS,ii)}}(w,V,ie,ce)):t.texImage2D(i.TEXTURE_2D,0,ge,V.width,V.height,0,ie,ce,V.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){we&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,ge,xe[0].width,xe[0].height,V.depth);for(let he=0,Te=xe.length;he<Te;he++)if(se=xe[he],w.format!==Dn)if(ie!==null)if(we){if(Je)if(w.layerUpdates.size>0){let He=tu(se.width,se.height,w.format,w.type);for(let Bt of w.layerUpdates){let ve=se.data.subarray(Bt*He/se.data.BYTES_PER_ELEMENT,(Bt+1)*He/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,Bt,se.width,se.height,1,ie,ve)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,V.depth,ie,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,ge,se.width,se.height,V.depth,0,se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,V.depth,ie,ce,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,ge,se.width,se.height,V.depth,0,ie,ce,se.data)}else{we&&ze&&t.texStorage2D(i.TEXTURE_2D,Qe,ge,xe[0].width,xe[0].height);for(let he=0,Te=xe.length;he<Te;he++)se=xe[he],w.format!==Dn?ie!==null?we?Je&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,ie,se.data):t.compressedTexImage2D(i.TEXTURE_2D,he,ge,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Je&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,ie,ce,se.data):t.texImage2D(i.TEXTURE_2D,he,ge,se.width,se.height,0,ie,ce,se.data)}else if(w.isDataArrayTexture)if(we){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,ge,V.width,V.height,V.depth),Je)if(w.layerUpdates.size>0){let he=tu(V.width,V.height,w.format,w.type);for(let Te of w.layerUpdates){let He=V.data.subarray(Te*he/V.data.BYTES_PER_ELEMENT,(Te+1)*he/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,V.width,V.height,1,ie,ce,He)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ie,ce,V.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,V.width,V.height,V.depth,0,ie,ce,V.data);else if(w.isData3DTexture)we?(ze&&t.texStorage3D(i.TEXTURE_3D,Qe,ge,V.width,V.height,V.depth),Je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ie,ce,V.data)):t.texImage3D(i.TEXTURE_3D,0,ge,V.width,V.height,V.depth,0,ie,ce,V.data);else if(w.isFramebufferTexture){if(ze)if(we)t.texStorage2D(i.TEXTURE_2D,Qe,ge,V.width,V.height);else{let he=V.width,Te=V.height;for(let He=0;He<Qe;He++)t.texImage2D(i.TEXTURE_2D,He,ge,he,Te,0,ie,ce,null),he>>=1,Te>>=1}}else if(xe.length>0){if(we&&ze){let he=Se(xe[0]);t.texStorage2D(i.TEXTURE_2D,Qe,ge,he.width,he.height)}for(let he=0,Te=xe.length;he<Te;he++)se=xe[he],we?Je&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ie,ce,se):t.texImage2D(i.TEXTURE_2D,he,ge,ie,ce,se);w.generateMipmaps=!1}else if(we){if(ze){let he=Se(V);t.texStorage2D(i.TEXTURE_2D,Qe,ge,he.width,he.height)}Je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,ce,V)}else t.texImage2D(i.TEXTURE_2D,0,ge,ie,ce,V);f(w)&&g(D),U.__version=R.version,w.onUpdate&&w.onUpdate(w)}E.__version=w.version}function Z(E,w,F,D,M,R){let U=r.convert(F.format,F.colorSpace),I=r.convert(F.type),q=v(F.internalFormat,U,I,F.colorSpace),z=n.get(w),V=n.get(F);if(V.__renderTarget=w,!z.__hasExternalTextures){let ie=Math.max(1,w.width>>R),ce=Math.max(1,w.height>>R);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?t.texImage3D(M,R,q,ie,ce,w.depth,0,U,I,null):t.texImage2D(M,R,q,ie,ce,0,U,I,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,M,V.__webglTexture,0,ae(w)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,M,V.__webglTexture,R),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(E,w,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),w.depthBuffer){let D=w.depthTexture,M=D&&D.isDepthTexture?D.type:null,R=x(w.stencilBuffer,M),U=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,I=ae(w);re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,I,R,w.width,w.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,I,R,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,R,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,E)}else{let D=w.textures;for(let M=0;M<D.length;M++){let R=D[M],U=r.convert(R.format,R.colorSpace),I=r.convert(R.type),q=v(R.internalFormat,U,I,R.colorSpace),z=ae(w);F&&re(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,z,q,w.width,w.height):re(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,z,q,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,q,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pe(E,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!w.depthTexture||!w.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=n.get(w.depthTexture);F.__renderTarget=w,F.__webglTexture&&w.depthTexture.image.width===w.width&&w.depthTexture.image.height===w.height||(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let D=F.__webglTexture,M=ae(w);if(w.depthTexture.format===ya)re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0);else{if(w.depthTexture.format!==va)throw new Error("Unknown depthTexture format");re(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0,M):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0)}}function fe(E){let w=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==E.depthTexture){let D=E.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),D){let M=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,D.removeEventListener("dispose",M)};D.addEventListener("dispose",M),w.__depthDisposeCallback=M}w.__boundDepthTexture=D}if(E.depthTexture&&!w.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let D=E.texture.mipmaps;D&&D.length>0?pe(w.__webglFramebuffer[0],E):pe(w.__webglFramebuffer,E)}else if(F){w.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[D]),w.__webglDepthbuffer[D]===void 0)w.__webglDepthbuffer[D]=i.createRenderbuffer(),de(w.__webglDepthbuffer[D],E,!1);else{let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,R)}}else{let D=E.texture.mipmaps;if(D&&D.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),de(w.__webglDepthbuffer,E,!1);else{let M=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,R=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,R),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,R)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}let be=[],ne=[];function ae(E){return Math.min(s.maxSamples,E.samples)}function re(E){let w=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function me(E,w){let F=E.colorSpace,D=E.format,M=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==os&&F!==gs&&(qe.getTransfer(F)===at?D===Dn&&M===Zn||console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),w}function Se(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=P;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),P+=1,E},this.resetTextureUnits=function(){P=0},this.setTexture2D=k,this.setTexture2DArray=function(E,w){let F=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version?K(F,E,w):t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+w)},this.setTexture3D=function(E,w){let F=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version?K(F,E,w):t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+w)},this.setTextureCube=function(E,w){let F=n.get(E);E.version>0&&F.__version!==E.version?function(D,M,R){if(M.image.length!==6)return;let U=X(D,M),I=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+R);let q=n.get(I);if(I.version!==q.__version||U===!0){t.activeTexture(i.TEXTURE0+R);let z=qe.getPrimaries(qe.workingColorSpace),V=M.colorSpace===gs?null:qe.getPrimaries(M.colorSpace),ie=M.colorSpace===gs||z===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ce=M.isCompressedTexture||M.image[0].isCompressedTexture,se=M.image[0]&&M.image[0].isDataTexture,ge=[];for(let ve=0;ve<6;ve++)ge[ve]=ce||se?se?M.image[ve].image:M.image[ve]:_(M.image[ve],!0,s.maxCubemapSize),ge[ve]=me(M,ge[ve]);let xe=ge[0],we=r.convert(M.format,M.colorSpace),ze=r.convert(M.type),Je=v(M.internalFormat,we,ze,M.colorSpace),Qe=M.isVideoTexture!==!0,he=q.__version===void 0||U===!0,Te=I.dataReady,He,Bt=S(M,xe);if(H(i.TEXTURE_CUBE_MAP,M),ce){Qe&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Je,xe.width,xe.height);for(let ve=0;ve<6;ve++){He=ge[ve].mipmaps;for(let nt=0;nt<He.length;nt++){let Ge=He[nt];M.format!==Dn?we!==null?Qe?Te&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,0,0,Ge.width,Ge.height,we,Ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,Je,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,0,0,Ge.width,Ge.height,we,ze,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt,Je,Ge.width,Ge.height,0,we,ze,Ge.data)}}}else{if(He=M.mipmaps,Qe&&he){He.length>0&&Bt++;let ve=Se(ge[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,Je,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(se){Qe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ge[ve].width,ge[ve].height,we,ze,ge[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Je,ge[ve].width,ge[ve].height,0,we,ze,ge[ve].data);for(let nt=0;nt<He.length;nt++){let Ge=He[nt].image[ve].image;Qe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,0,0,Ge.width,Ge.height,we,ze,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,Je,Ge.width,Ge.height,0,we,ze,Ge.data)}}else{Qe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,we,ze,ge[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Je,we,ze,ge[ve]);for(let nt=0;nt<He.length;nt++){let Ge=He[nt];Qe?Te&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,0,0,we,ze,Ge.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,nt+1,Je,we,ze,Ge.image[ve])}}}f(M)&&g(i.TEXTURE_CUBE_MAP),q.__version=I.version,M.onUpdate&&M.onUpdate(M)}D.__version=M.version}(F,E,w):t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+w)},this.rebindTextures=function(E,w,F){let D=n.get(E);w!==void 0&&Z(D.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&fe(E)},this.setupRenderTarget=function(E){let w=E.texture,F=n.get(E),D=n.get(w);E.addEventListener("dispose",C);let M=E.textures,R=E.isWebGLCubeRenderTarget===!0,U=M.length>1;if(U||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=w.version,a.memory.textures++),R){F.__webglFramebuffer=[];for(let I=0;I<6;I++)if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer[I]=[];for(let q=0;q<w.mipmaps.length;q++)F.__webglFramebuffer[I][q]=i.createFramebuffer()}else F.__webglFramebuffer[I]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){F.__webglFramebuffer=[];for(let I=0;I<w.mipmaps.length;I++)F.__webglFramebuffer[I]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(U)for(let I=0,q=M.length;I<q;I++){let z=n.get(M[I]);z.__webglTexture===void 0&&(z.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&re(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let I=0;I<M.length;I++){let q=M[I];F.__webglColorRenderbuffer[I]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[I]);let z=r.convert(q.format,q.colorSpace),V=r.convert(q.type),ie=v(q.internalFormat,z,V,q.colorSpace,E.isXRRenderTarget===!0),ce=ae(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,ie,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+I,i.RENDERBUFFER,F.__webglColorRenderbuffer[I])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),de(F.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(R){t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),H(i.TEXTURE_CUBE_MAP,w);for(let I=0;I<6;I++)if(w.mipmaps&&w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)Z(F.__webglFramebuffer[I][q],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,q);else Z(F.__webglFramebuffer[I],E,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+I,0);f(w)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(U){for(let I=0,q=M.length;I<q;I++){let z=M[I],V=n.get(z),ie=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ie=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,V.__webglTexture),H(ie,z),Z(F.__webglFramebuffer,E,z,i.COLOR_ATTACHMENT0+I,ie,0),f(z)&&g(ie)}t.unbindTexture()}else{let I=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(I=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,D.__webglTexture),H(I,w),w.mipmaps&&w.mipmaps.length>0)for(let q=0;q<w.mipmaps.length;q++)Z(F.__webglFramebuffer[q],E,w,i.COLOR_ATTACHMENT0,I,q);else Z(F.__webglFramebuffer,E,w,i.COLOR_ATTACHMENT0,I,0);f(w)&&g(I),t.unbindTexture()}E.depthBuffer&&fe(E)},this.updateRenderTargetMipmap=function(E){let w=E.textures;for(let F=0,D=w.length;F<D;F++){let M=w[F];if(f(M)){let R=y(E),U=n.get(M).__webglTexture;t.bindTexture(R,U),g(R),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(re(E)===!1){let w=E.textures,F=E.width,D=E.height,M=i.COLOR_BUFFER_BIT,R=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(E),I=w.length>1;if(I)for(let z=0;z<w.length;z++)t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer);let q=E.texture.mipmaps;q&&q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let z=0;z<w.length;z++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),I){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[z]);let V=n.get(w[z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,F,D,0,0,F,D,M,i.NEAREST),l===!0&&(be.length=0,ne.length=0,be.push(i.COLOR_ATTACHMENT0+z),E.depthBuffer&&E.resolveDepthBuffer===!1&&(be.push(R),ne.push(R),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),I)for(let z=0;z<w.length;z++){t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,U.__webglColorRenderbuffer[z]);let V=n.get(w[z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.TEXTURE_2D,V,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let w=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=re}function x_(i,e){return{convert:function(t,n=gs){let s,r=qe.getTransfer(n);if(t===Zn)return i.UNSIGNED_BYTE;if(t===vl)return i.UNSIGNED_SHORT_4_4_4_4;if(t===xl)return i.UNSIGNED_SHORT_5_5_5_1;if(t===_h)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===yh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===fh)return i.BYTE;if(t===gh)return i.SHORT;if(t===ar)return i.UNSIGNED_SHORT;if(t===yl)return i.INT;if(t===fs)return i.UNSIGNED_INT;if(t===Ln)return i.FLOAT;if(t===or)return i.HALF_FLOAT;if(t===kp)return i.ALPHA;if(t===Hp)return i.RGB;if(t===Dn)return i.RGBA;if(t===ya)return i.DEPTH_COMPONENT;if(t===va)return i.DEPTH_STENCIL;if(t===Ml)return i.RED;if(t===bl)return i.RED_INTEGER;if(t===zp)return i.RG;if(t===vh)return i.RG_INTEGER;if(t===xh)return i.RGBA_INTEGER;if(t===Sl||t===wl||t===El||t===Tl)if(r===at){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===wl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===El)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Tl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Mh||t===bh||t===Sh||t===wh){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===Mh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===bh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===wh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Eh||t===Th||t===Ah){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===Eh||t===Th)return r===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===Ah)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}if(t===Rh||t===Ch||t===Ph||t===Ih||t===Lh||t===Dh||t===Nh||t===Uh||t===Oh||t===Fh||t===Bh||t===kh||t===Hh||t===zh){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===Rh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ch)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ph)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Ih)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Lh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Dh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Nh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Uh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Oh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Fh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Bh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===kh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Hh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===zh)return r===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Gh||t===Vh||t===Wh){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===Gh)return r===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Vh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Wh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Xh||t===jh||t===Yh||t===qh){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===Xh)return s.COMPRESSED_RED_RGTC1_EXT;if(t===jh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Yh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===qh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===lr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jr(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new In({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fu=class extends Xn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,_=typeof XRWebGLBinding<"u",f=new mu,g={},y=t.getContextAttributes(),v=null,x=null,S=[],b=[],C=new ee,L=null,P=new Wt;P.viewport=new pt;let k=new Wt;k.viewport=new pt;let G=[P,k],O=new al,Y=null,H=null;function X(ne){let ae=b.indexOf(ne.inputSource);if(ae===-1)return;let re=S[ae];re!==void 0&&(re.update(ne.inputSource,ne.frame,c||a),re.dispatchEvent({type:ne.type,data:ne.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let ne=0;ne<S.length;ne++){let ae=b[ne];ae!==null&&(b[ne]=null,S[ne].disconnect(ae))}Y=null,H=null,f.reset();for(let ne in g)delete g[ne];e.setRenderTarget(v),p=null,d=null,u=null,s=null,x=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}function K(ne){for(let ae=0;ae<ne.removed.length;ae++){let re=ne.removed[ae],me=b.indexOf(re);me>=0&&(b[me]=null,S[me].disconnect(re))}for(let ae=0;ae<ne.added.length;ae++){let re=ne.added[ae],me=b.indexOf(re);if(me===-1){for(let E=0;E<S.length;E++){if(E>=b.length){b.push(re),me=E;break}if(b[E]===null){b[E]=re,me=E;break}}if(me===-1)break}let Se=S[me];Se&&Se.connect(re)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ae=S[ne];return ae===void 0&&(ae=new Zs,S[ne]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ne){let ae=S[ne];return ae===void 0&&(ae=new Zs,S[ne]=ae),ae.getGripSpace()},this.getHand=function(ne){let ae=S[ne];return ae===void 0&&(ae=new Zs,S[ne]=ae),ae.getHandSpace()},this.setFramebufferScaleFactor=function(ne){r=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){o=ne,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ne){c=ne},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ne){if(s=ne,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),y.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,re=null,me=null;y.depth&&(me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=y.stencil?va:ya,re=y.stencil?lr:fs);let Se={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Se),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new jn(d.textureWidth,d.textureHeight,{format:Dn,type:Zn,depthTexture:new Kr(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new jn(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};let Z=new A,de=new A;function pe(ne,ae){ae===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ae.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(s===null)return;let ae=ne.near,re=ne.far;f.texture!==null&&(f.depthNear>0&&(ae=f.depthNear),f.depthFar>0&&(re=f.depthFar)),O.near=k.near=P.near=ae,O.far=k.far=P.far=re,Y===O.near&&H===O.far||(s.updateRenderState({depthNear:O.near,depthFar:O.far}),Y=O.near,H=O.far),O.layers.mask=6|ne.layers.mask,P.layers.mask=3&O.layers.mask,k.layers.mask=5&O.layers.mask;let me=ne.parent,Se=O.cameras;pe(O,me);for(let E=0;E<Se.length;E++)pe(Se[E],me);Se.length===2?function(E,w,F){Z.setFromMatrixPosition(w.matrixWorld),de.setFromMatrixPosition(F.matrixWorld);let D=Z.distanceTo(de),M=w.projectionMatrix.elements,R=F.projectionMatrix.elements,U=M[14]/(M[10]-1),I=M[14]/(M[10]+1),q=(M[9]+1)/M[5],z=(M[9]-1)/M[5],V=(M[8]-1)/M[0],ie=(R[8]+1)/R[0],ce=U*V,se=U*ie,ge=D/(-V+ie),xe=ge*-V;if(w.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(xe),E.translateZ(ge),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),M[10]===-1)E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let we=U+ge,ze=I+ge,Je=ce-xe,Qe=se+(D-xe),he=q*I/ze*we,Te=z*I/ze*we;E.projectionMatrix.makePerspective(Je,Qe,he,Te,we,ze),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}(O,P,k):O.projectionMatrix.copy(P.projectionMatrix),function(E,w,F){F===null?E.matrix.copy(w.matrixWorld):(E.matrix.copy(F.matrixWorld),E.matrix.invert(),E.matrix.multiply(w.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=2*js*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}(ne,O,me)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(ne){l=ne,d!==null&&(d.fixedFoveation=ne),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ne)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(O)},this.getCameraTexture=function(ne){return g[ne]};let fe=null,be=new Cm;be.setAnimationLoop(function(ne,ae){if(h=ae.getViewerPose(c||a),m=ae,h!==null){let re=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let me=!1;re.length!==O.cameras.length&&(O.cameras.length=0,me=!0);for(let E=0;E<re.length;E++){let w=re[E],F=null;if(p!==null)F=p.getViewport(w);else{let M=u.getViewSubImage(d,w);F=M.viewport,E===0&&(e.setRenderTargetTextures(x,M.colorTexture,M.depthStencilTexture),e.setRenderTarget(x))}let D=G[E];D===void 0&&(D=new Wt,D.layers.enable(E),D.viewport=new pt,G[E]=D),D.matrix.fromArray(w.transform.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale),D.projectionMatrix.fromArray(w.projectionMatrix),D.projectionMatrixInverse.copy(D.projectionMatrix).invert(),D.viewport.set(F.x,F.y,F.width,F.height),E===0&&(O.matrix.copy(D.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),me===!0&&O.cameras.push(D)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let E=u.getDepthInformation(re[0]);E&&E.isValid&&E.texture&&f.init(E,s.renderState)}if(Se&&Se.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let E=0;E<re.length;E++){let w=re[E].camera;if(w){let F=g[w];F||(F=new Jr,g[w]=F);let D=u.getCameraImage(w);F.sourceTexture=D}}}}for(let re=0;re<S.length;re++){let me=b[re],Se=S[re];me!==null&&Se!==void 0&&Se.update(me,ae,c||a)}fe&&fe(ne,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),m=null}),this.setAnimationLoop=function(ne){fe=ne},this.dispose=function(){}}},xs=new Pn,M_=new De;function b_(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===cn&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===cn&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(s.envMap.value=o,xs.copy(l),xs.x*=-1,xs.y*=-1,xs.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),s.envMapRotation.value.setFromMatrix4(M_.makeRotationFromEuler(xs)),s.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,Jh(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,a,o,l){r.isMeshBasicMaterial||r.isMeshLambertMaterial?n(s,r):r.isMeshToonMaterial?(n(s,r),function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)}(s,r)):r.isMeshPhongMaterial?(n(s,r),function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)}(s,r)):r.isMeshStandardMaterial?(n(s,r),function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)}(s,r),r.isMeshPhysicalMaterial&&function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===cn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))}(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),function(c,h){h.matcap&&(c.matcap.value=h.matcap)}(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far}(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))}(s,r),r.isLineDashedMaterial&&function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale}(s,r)):r.isPointsMaterial?function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(s,r,a,o):r.isSpriteMaterial?function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)}(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function S_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,m){let _=u.value,f=d+"_"+p;if(m[f]===void 0)return m[f]=typeof _=="number"||typeof _=="boolean"?_:_.clone(),!0;{let g=m[f];if(typeof _=="number"||typeof _=="boolean"){if(g!==_)return m[f]=_,!0}else if(g.equals(_)===!1)return g.copy(_),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=a.indexOf(d.__bindingPointIndex);a.splice(p,1),i.deleteBuffer(s[d.id]),delete s[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=s[u.id];p===void 0&&(function(f){let g=f.uniforms,y=0,v=16;for(let S=0,b=g.length;S<b;S++){let C=Array.isArray(g[S])?g[S]:[g[S]];for(let L=0,P=C.length;L<P;L++){let k=C[L],G=Array.isArray(k.value)?k.value:[k.value];for(let O=0,Y=G.length;O<Y;O++){let H=c(G[O]),X=y%v,B=X%H.boundary,K=X+B;y+=B,K!==0&&v-K<H.storage&&(y+=v-K),k.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=y,y+=H.storage}}}let x=y%v;x>0&&(y+=v-x),f.__size=y,f.__cache={}}(u),p=function(f){let g=function(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}();f.__bindingPointIndex=g;let y=i.createBuffer(),v=f.__size,x=f.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,x),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,y),y}(u),s[u.id]=p,u.addEventListener("dispose",h));let m=d.program;n.updateUBOMapping(u,m);let _=e.render.frame;r[u.id]!==_&&(function(f){let g=s[f.id],y=f.uniforms,v=f.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let x=0,S=y.length;x<S;x++){let b=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,L=b.length;C<L;C++){let P=b[C];if(l(P,x,C,v)===!0){let k=P.__offset,G=Array.isArray(P.value)?P.value:[P.value],O=0;for(let Y=0;Y<G.length;Y++){let H=G[Y],X=c(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,k+O,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}(u),r[u.id]=_)},dispose:function(){for(let u in s)i.deleteBuffer(s[u]);a=[],s={},r={}}}}var Il=class{constructor(e={}){let{canvas:t=Jp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),_=new Int32Array(4),f=null,g=null,y=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,S=!1;this._outputColorSpace=Kt;let b=0,C=0,L=null,P=-1,k=null,G=new pt,O=new pt,Y=null,H=new Ae(0),X=0,B=t.width,K=t.height,Z=1,de=null,pe=null,fe=new pt(0,0,B,K),be=new pt(0,0,B,K),ne=!1,ae=new Ui,re=!1,me=!1,Se=new De,E=new A,w=new pt,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function M(){return L===null?Z:1}let R,U,I,q,z,V,ie,ce,se,ge,xe,we,ze,Je,Qe,he,Te,He,Bt,ve,nt,Ge,vn,ii,N=n;function Pt(T,W){return t.getContext(T,W)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vo}`),t.addEventListener("webglcontextlost",ji,!1),t.addEventListener("webglcontextrestored",Yi,!1),t.addEventListener("webglcontextcreationerror",vr,!1),N===null){let W="webgl2";if(N=Pt(W,T),N===null)throw Pt(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}function kt(){R=new r0(N),R.init(),Ge=new x_(N,R),U=new e0(N,R,e,Ge),I=new y_(N,R),U.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),q=new l0(N),z=new l_,V=new v_(N,R,I,z,U,Ge,q),ie=new n0(x),ce=new s0(x),se=new $g(N),vn=new Jg(N,se),ge=new a0(N,se,q,vn),xe=new h0(N,ge,se,q),Bt=new c0(N,U,V),he=new t0(z),we=new o_(x,ie,ce,R,U,vn,he),ze=new b_(x,z),Je=new h_,Qe=new f_(R),He=new Kg(x,ie,ce,I,xe,p,l),Te=new g_(x,xe,U),ii=new S_(N,q,U,I),ve=new Qg(N,R,q),nt=new o0(N,R,q),q.programs=we.programs,x.capabilities=U,x.extensions=R,x.properties=z,x.renderLists=Je,x.shadowMap=Te,x.state=I,x.info=q}kt();let gt=new fu(x,N);function ji(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Yi(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let T=q.autoReset,W=Te.enabled,$=Te.autoUpdate,Q=Te.needsUpdate,j=Te.type;kt(),q.autoReset=T,Te.enabled=W,Te.autoUpdate=$,Te.needsUpdate=Q,Te.type=j}function vr(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Aa(T){let W=T.target;W.removeEventListener("dispose",Aa),function($){(function(Q){let j=z.get(Q).programs;j!==void 0&&(j.forEach(function(te){we.releaseProgram(te)}),Q.isShaderMaterial&&we.releaseShaderCache(Q))})($),z.remove($)}(W)}function Wl(T,W,$){T.transparent===!0&&T.side===Tt&&T.forceSinglePass===!1?(T.side=cn,T.needsUpdate=!0,Ca(T,W,$),T.side=ir,T.needsUpdate=!0,Ca(T,W,$),T.side=Tt):Ca(T,W,$)}this.xr=gt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let T=R.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=R.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(T){T!==void 0&&(Z=T,this.setSize(B,K,!1))},this.getSize=function(T){return T.set(B,K)},this.setSize=function(T,W,$=!0){gt.isPresenting?console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting."):(B=T,K=W,t.width=Math.floor(T*Z),t.height=Math.floor(W*Z),$===!0&&(t.style.width=T+"px",t.style.height=W+"px"),this.setViewport(0,0,T,W))},this.getDrawingBufferSize=function(T){return T.set(B*Z,K*Z).floor()},this.setDrawingBufferSize=function(T,W,$){B=T,K=W,Z=$,t.width=Math.floor(T*$),t.height=Math.floor(W*$),this.setViewport(0,0,T,W)},this.getCurrentViewport=function(T){return T.copy(G)},this.getViewport=function(T){return T.copy(fe)},this.setViewport=function(T,W,$,Q){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,W,$,Q),I.viewport(G.copy(fe).multiplyScalar(Z).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,W,$,Q){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,W,$,Q),I.scissor(O.copy(be).multiplyScalar(Z).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(T){I.setScissorTest(ne=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){pe=T},this.getClearColor=function(T){return T.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(T=!0,W=!0,$=!0){let Q=0;if(T){let j=!1;if(L!==null){let te=L.texture.format;j=te===xh||te===vh||te===bl}if(j){let te=L.texture.type,ue=te===Zn||te===fs||te===ar||te===lr||te===vl||te===xl,_e=He.getClearColor(),Me=He.getClearAlpha(),Ce=_e.r,Ie=_e.g,Pe=_e.b;ue?(m[0]=Ce,m[1]=Ie,m[2]=Pe,m[3]=Me,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=Ce,_[1]=Ie,_[2]=Pe,_[3]=Me,N.clearBufferiv(N.COLOR,0,_))}else Q|=N.COLOR_BUFFER_BIT}W&&(Q|=N.DEPTH_BUFFER_BIT),$&&(Q|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ji,!1),t.removeEventListener("webglcontextrestored",Yi,!1),t.removeEventListener("webglcontextcreationerror",vr,!1),He.dispose(),Je.dispose(),Qe.dispose(),z.dispose(),ie.dispose(),ce.dispose(),xe.dispose(),vn.dispose(),ii.dispose(),we.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Nu),gt.removeEventListener("sessionend",Uu),qi.stop()},this.renderBufferDirect=function(T,W,$,Q,j,te){W===null&&(W=F);let ue=j.isMesh&&j.matrixWorld.determinant()<0,_e=function(Ve,_t,Nt,ke,Le){_t.isScene!==!0&&(_t=F),V.resetTextureUnits();let xn=_t.fog,Yl=ke.isMeshStandardMaterial?_t.environment:null,Pa=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:os,wi=(ke.isMeshStandardMaterial?ce:ie).get(ke.envMap||Yl),On=ke.vertexColors===!0&&!!Nt.attributes.color&&Nt.attributes.color.itemSize===4,Ss=!!Nt.attributes.tangent&&(!!ke.normalMap||ke.anisotropy>0),si=!!Nt.morphAttributes.position,ql=!!Nt.morphAttributes.normal,ws=!!Nt.morphAttributes.color,zu=xi;ke.toneMapped&&(L!==null&&L.isXRRenderTarget!==!0||(zu=x.toneMapping));let Gu=Nt.morphAttributes.position||Nt.morphAttributes.normal||Nt.morphAttributes.color,Af=Gu!==void 0?Gu.length:0,We=z.get(ke),Rf=g.state.lights;if(re===!0&&(me===!0||Ve!==k)){let mn=Ve===k&&ke.id===P;he.setState(ke,Ve,mn)}let Mn=!1;ke.version===We.__version?We.needsLights&&We.lightsStateVersion!==Rf.state.version||We.outputColorSpace!==Pa||Le.isBatchedMesh&&We.batching===!1?Mn=!0:Le.isBatchedMesh||We.batching!==!0?Le.isBatchedMesh&&We.batchingColor===!0&&Le.colorTexture===null||Le.isBatchedMesh&&We.batchingColor===!1&&Le.colorTexture!==null||Le.isInstancedMesh&&We.instancing===!1?Mn=!0:Le.isInstancedMesh||We.instancing!==!0?Le.isSkinnedMesh&&We.skinning===!1?Mn=!0:Le.isSkinnedMesh||We.skinning!==!0?Le.isInstancedMesh&&We.instancingColor===!0&&Le.instanceColor===null||Le.isInstancedMesh&&We.instancingColor===!1&&Le.instanceColor!==null||Le.isInstancedMesh&&We.instancingMorph===!0&&Le.morphTexture===null||Le.isInstancedMesh&&We.instancingMorph===!1&&Le.morphTexture!==null||We.envMap!==wi||ke.fog===!0&&We.fog!==xn?Mn=!0:We.numClippingPlanes===void 0||We.numClippingPlanes===he.numPlanes&&We.numIntersection===he.numIntersection?(We.vertexAlphas!==On||We.vertexTangents!==Ss||We.morphTargets!==si||We.morphNormals!==ql||We.morphColors!==ws||We.toneMapping!==zu||We.morphTargetsCount!==Af)&&(Mn=!0):Mn=!0:Mn=!0:Mn=!0:Mn=!0:(Mn=!0,We.__version=ke.version);let $i=We.currentProgram;Mn===!0&&($i=Ca(ke,_t,Le));let Vu=!1,xr=!1,$l=!1,St=$i.getUniforms(),Ei=We.uniforms;if(I.useProgram($i.program)&&(Vu=!0,xr=!0,$l=!0),ke.id!==P&&(P=ke.id,xr=!0),Vu||k!==Ve){I.buffers.depth.getReversed()&&Ve.reversedDepth!==!0&&(Ve._reversedDepth=!0,Ve.updateProjectionMatrix()),St.setValue(N,"projectionMatrix",Ve.projectionMatrix),St.setValue(N,"viewMatrix",Ve.matrixWorldInverse);let mn=St.map.cameraPosition;mn!==void 0&&mn.setValue(N,E.setFromMatrixPosition(Ve.matrixWorld)),U.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(Ve.far+1)/Math.LN2)),(ke.isMeshPhongMaterial||ke.isMeshToonMaterial||ke.isMeshLambertMaterial||ke.isMeshBasicMaterial||ke.isMeshStandardMaterial||ke.isShaderMaterial)&&St.setValue(N,"isOrthographic",Ve.isOrthographicCamera===!0),k!==Ve&&(k=Ve,xr=!0,$l=!0)}if(Le.isSkinnedMesh){St.setOptional(N,Le,"bindMatrix"),St.setOptional(N,Le,"bindMatrixInverse");let mn=Le.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),St.setValue(N,"boneTexture",mn.boneTexture,V))}Le.isBatchedMesh&&(St.setOptional(N,Le,"batchingTexture"),St.setValue(N,"batchingTexture",Le._matricesTexture,V),St.setOptional(N,Le,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",Le._indirectTexture,V),St.setOptional(N,Le,"batchingColorTexture"),Le._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",Le._colorsTexture,V));let Zl=Nt.morphAttributes;Zl.position===void 0&&Zl.normal===void 0&&Zl.color===void 0||Bt.update(Le,Nt,$i),(xr||We.receiveShadow!==Le.receiveShadow)&&(We.receiveShadow=Le.receiveShadow,St.setValue(N,"receiveShadow",Le.receiveShadow)),ke.isMeshGouraudMaterial&&ke.envMap!==null&&(Ei.envMap.value=wi,Ei.flipEnvMap.value=wi.isCubeTexture&&wi.isRenderTargetTexture===!1?-1:1),ke.isMeshStandardMaterial&&ke.envMap===null&&_t.environment!==null&&(Ei.envMapIntensity.value=_t.environmentIntensity),xr&&(St.setValue(N,"toneMappingExposure",x.toneMappingExposure),We.needsLights&&(bn=$l,(Fn=Ei).ambientLightColor.needsUpdate=bn,Fn.lightProbe.needsUpdate=bn,Fn.directionalLights.needsUpdate=bn,Fn.directionalLightShadows.needsUpdate=bn,Fn.pointLights.needsUpdate=bn,Fn.pointLightShadows.needsUpdate=bn,Fn.spotLights.needsUpdate=bn,Fn.spotLightShadows.needsUpdate=bn,Fn.rectAreaLights.needsUpdate=bn,Fn.hemisphereLights.needsUpdate=bn),xn&&ke.fog===!0&&ze.refreshFogUniforms(Ei,xn),ze.refreshMaterialUniforms(Ei,ke,Z,K,g.state.transmissionRenderTarget[Ve.id]),ur.upload(N,ku(We),Ei,V));var Fn,bn;if(ke.isShaderMaterial&&ke.uniformsNeedUpdate===!0&&(ur.upload(N,ku(We),Ei,V),ke.uniformsNeedUpdate=!1),ke.isSpriteMaterial&&St.setValue(N,"center",Le.center),St.setValue(N,"modelViewMatrix",Le.modelViewMatrix),St.setValue(N,"normalMatrix",Le.normalMatrix),St.setValue(N,"modelMatrix",Le.matrixWorld),ke.isShaderMaterial||ke.isRawShaderMaterial){let mn=ke.uniformsGroups;for(let Kl=0,Cf=mn.length;Kl<Cf;Kl++){let Wu=mn[Kl];ii.update(Wu,$i),ii.bind(Wu,$i)}}return $i}(T,W,$,Q,j);I.setMaterial(Q,ue);let Me=$.index,Ce=1;if(Q.wireframe===!0){if(Me=ge.getWireframeAttribute($),Me===void 0)return;Ce=2}let Ie=$.drawRange,Pe=$.attributes.position,Be=Ie.start*Ce,mt=(Ie.start+Ie.count)*Ce;te!==null&&(Be=Math.max(Be,te.start*Ce),mt=Math.min(mt,(te.start+te.count)*Ce)),Me!==null?(Be=Math.max(Be,0),mt=Math.min(mt,Me.count)):Pe!=null&&(Be=Math.max(Be,0),mt=Math.min(mt,Pe.count));let xt=mt-Be;if(xt<0||xt===1/0)return;let bt;vn.setup(j,Q,_e,$,Me);let ft=ve;if(Me!==null&&(bt=se.get(Me),ft=nt,ft.setIndex(bt)),j.isMesh)Q.wireframe===!0?(I.setLineWidth(Q.wireframeLinewidth*M()),ft.setMode(N.LINES)):ft.setMode(N.TRIANGLES);else if(j.isLine){let Ve=Q.linewidth;Ve===void 0&&(Ve=1),I.setLineWidth(Ve*M()),j.isLineSegments?ft.setMode(N.LINES):j.isLineLoop?ft.setMode(N.LINE_LOOP):ft.setMode(N.LINE_STRIP)}else j.isPoints?ft.setMode(N.POINTS):j.isSprite&&ft.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ft.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(R.get("WEBGL_multi_draw"))ft.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ve=j._multiDrawStarts,_t=j._multiDrawCounts,Nt=j._multiDrawCount,ke=Me?se.get(Me).bytesPerElement:1,Le=z.get(Q).currentProgram.getUniforms();for(let xn=0;xn<Nt;xn++)Le.setValue(N,"_gl_DrawID",xn),ft.render(Ve[xn]/ke,_t[xn])}else if(j.isInstancedMesh)ft.renderInstances(Be,xt,j.count);else if($.isInstancedBufferGeometry){let Ve=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,_t=Math.min($.instanceCount,Ve);ft.renderInstances(Be,xt,_t)}else ft.render(Be,xt)},this.compile=function(T,W,$=null){$===null&&($=T),g=Qe.get($),g.init(W),v.push(g),$.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),T!==$&&T.traverseVisible(function(j){j.isLight&&j.layers.test(W.layers)&&(g.pushLight(j),j.castShadow&&g.pushShadow(j))}),g.setupLights();let Q=new Set;return T.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let te=j.material;if(te)if(Array.isArray(te))for(let ue=0;ue<te.length;ue++){let _e=te[ue];Wl(_e,$,j),Q.add(_e)}else Wl(te,$,j),Q.add(te)}),g=v.pop(),Q},this.compileAsync=function(T,W,$=null){let Q=this.compile(T,W,$);return new Promise(j=>{function te(){Q.forEach(function(ue){z.get(ue).currentProgram.isReady()&&Q.delete(ue)}),Q.size!==0?setTimeout(te,10):j(T)}R.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let Xl=null;function Nu(){qi.stop()}function Uu(){qi.start()}let qi=new Cm;function jl(T,W,$,Q){if(T.visible===!1)return;if(T.layers.test(W.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(W);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ae.intersectsSprite(T)){Q&&w.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Se);let te=xe.update(T),ue=T.material;ue.visible&&f.push(T,te,ue,$,w.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ae.intersectsObject(T))){let te=xe.update(T),ue=T.material;if(Q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),w.copy(T.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),w.copy(te.boundingSphere.center)),w.applyMatrix4(T.matrixWorld).applyMatrix4(Se)),Array.isArray(ue)){let _e=te.groups;for(let Me=0,Ce=_e.length;Me<Ce;Me++){let Ie=_e[Me],Pe=ue[Ie.materialIndex];Pe&&Pe.visible&&f.push(T,te,Pe,$,w.z,Ie)}}else ue.visible&&f.push(T,te,ue,$,w.z,null)}}let j=T.children;for(let te=0,ue=j.length;te<ue;te++)jl(j[te],W,$,Q)}function Ou(T,W,$,Q){let j=T.opaque,te=T.transmissive,ue=T.transparent;g.setupLightsView($),re===!0&&he.setGlobalState(x.clippingPlanes,$),Q&&I.viewport(G.copy(Q)),j.length>0&&Ra(j,W,$),te.length>0&&Ra(te,W,$),ue.length>0&&Ra(ue,W,$),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Fu(T,W,$,Q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Q.id]===void 0&&(g.state.transmissionRenderTarget[Q.id]=new jn(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")||R.has("EXT_color_buffer_float")?or:Zn,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let j=g.state.transmissionRenderTarget[Q.id],te=Q.viewport||G;j.setSize(te.z*x.transmissionResolutionScale,te.w*x.transmissionResolutionScale);let ue=x.getRenderTarget(),_e=x.getActiveCubeFace(),Me=x.getActiveMipmapLevel();x.setRenderTarget(j),x.getClearColor(H),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),D&&He.render($);let Ce=x.toneMapping;x.toneMapping=xi;let Ie=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),g.setupLightsView(Q),re===!0&&he.setGlobalState(x.clippingPlanes,Q),Ra(T,$,Q),V.updateMultisampleRenderTarget(j),V.updateRenderTargetMipmap(j),R.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Be=0,mt=W.length;Be<mt;Be++){let xt=W[Be],bt=xt.object,ft=xt.geometry,Ve=xt.material,_t=xt.group;if(Ve.side===Tt&&bt.layers.test(Q.layers)){let Nt=Ve.side;Ve.side=cn,Ve.needsUpdate=!0,Bu(bt,$,Q,ft,Ve,_t),Ve.side=Nt,Ve.needsUpdate=!0,Pe=!0}}Pe===!0&&(V.updateMultisampleRenderTarget(j),V.updateRenderTargetMipmap(j))}x.setRenderTarget(ue,_e,Me),x.setClearColor(H,X),Ie!==void 0&&(Q.viewport=Ie),x.toneMapping=Ce}function Ra(T,W,$){let Q=W.isScene===!0?W.overrideMaterial:null;for(let j=0,te=T.length;j<te;j++){let ue=T[j],_e=ue.object,Me=ue.geometry,Ce=ue.group,Ie=ue.material;Ie.allowOverride===!0&&Q!==null&&(Ie=Q),_e.layers.test($.layers)&&Bu(_e,W,$,Me,Ie,Ce)}}function Bu(T,W,$,Q,j,te){T.onBeforeRender(x,W,$,Q,j,te),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),j.onBeforeRender(x,W,$,Q,T,te),j.transparent===!0&&j.side===Tt&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,x.renderBufferDirect($,W,Q,j,T,te),j.side=ir,j.needsUpdate=!0,x.renderBufferDirect($,W,Q,j,T,te),j.side=Tt):x.renderBufferDirect($,W,Q,j,T,te),T.onAfterRender(x,W,$,Q,j,te)}function Ca(T,W,$){W.isScene!==!0&&(W=F);let Q=z.get(T),j=g.state.lights,te=g.state.shadowsArray,ue=j.state.version,_e=we.getParameters(T,j.state,te,W,$),Me=we.getProgramCacheKey(_e),Ce=Q.programs;Q.environment=T.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(T.isMeshStandardMaterial?ce:ie).get(T.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&T.envMap===null?W.environmentRotation:T.envMapRotation,Ce===void 0&&(T.addEventListener("dispose",Aa),Ce=new Map,Q.programs=Ce);let Ie=Ce.get(Me);if(Ie!==void 0){if(Q.currentProgram===Ie&&Q.lightsStateVersion===ue)return Hu(T,_e),Ie}else _e.uniforms=we.getUniforms(T),T.onBeforeCompile(_e,x),Ie=we.acquireProgram(_e,Me),Ce.set(Me,Ie),Q.uniforms=_e.uniforms;let Pe=Q.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(Pe.clippingPlanes=he.uniform),Hu(T,_e),Q.needsLights=function(Be){return Be.isMeshLambertMaterial||Be.isMeshToonMaterial||Be.isMeshPhongMaterial||Be.isMeshStandardMaterial||Be.isShadowMaterial||Be.isShaderMaterial&&Be.lights===!0}(T),Q.lightsStateVersion=ue,Q.needsLights&&(Pe.ambientLightColor.value=j.state.ambient,Pe.lightProbe.value=j.state.probe,Pe.directionalLights.value=j.state.directional,Pe.directionalLightShadows.value=j.state.directionalShadow,Pe.spotLights.value=j.state.spot,Pe.spotLightShadows.value=j.state.spotShadow,Pe.rectAreaLights.value=j.state.rectArea,Pe.ltc_1.value=j.state.rectAreaLTC1,Pe.ltc_2.value=j.state.rectAreaLTC2,Pe.pointLights.value=j.state.point,Pe.pointLightShadows.value=j.state.pointShadow,Pe.hemisphereLights.value=j.state.hemi,Pe.directionalShadowMap.value=j.state.directionalShadowMap,Pe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Pe.spotShadowMap.value=j.state.spotShadowMap,Pe.spotLightMatrix.value=j.state.spotLightMatrix,Pe.spotLightMap.value=j.state.spotLightMap,Pe.pointShadowMap.value=j.state.pointShadowMap,Pe.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=Ie,Q.uniformsList=null,Ie}function ku(T){if(T.uniformsList===null){let W=T.currentProgram.getUniforms();T.uniformsList=ur.seqWithValue(W.seq,T.uniforms)}return T.uniformsList}function Hu(T,W){let $=z.get(T);$.outputColorSpace=W.outputColorSpace,$.batching=W.batching,$.batchingColor=W.batchingColor,$.instancing=W.instancing,$.instancingColor=W.instancingColor,$.instancingMorph=W.instancingMorph,$.skinning=W.skinning,$.morphTargets=W.morphTargets,$.morphNormals=W.morphNormals,$.morphColors=W.morphColors,$.morphTargetsCount=W.morphTargetsCount,$.numClippingPlanes=W.numClippingPlanes,$.numIntersection=W.numClipIntersection,$.vertexAlphas=W.vertexAlphas,$.vertexTangents=W.vertexTangents,$.toneMapping=W.toneMapping}qi.setAnimationLoop(function(T){Xl&&Xl(T)}),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(T){Xl=T,gt.setAnimationLoop(T),T===null?qi.stop():qi.start()},gt.addEventListener("sessionstart",Nu),gt.addEventListener("sessionend",Uu),this.render=function(T,W){if(W!==void 0&&W.isCamera!==!0)return void console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(S===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(W),W=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,W,L),g=Qe.get(T,v.length),g.init(W),v.push(g),Se.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ae.setFromProjectionMatrix(Se,_i,W.reversedDepth),me=this.localClippingEnabled,re=he.init(this.clippingPlanes,me),f=Je.get(T,y.length),f.init(),y.push(f),gt.enabled===!0&&gt.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&jl(te,W,-1/0,x.sortObjects)}jl(T,W,0,x.sortObjects),f.finish(),x.sortObjects===!0&&f.sort(de,pe),D=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,D&&He.addToRenderList(f,T),this.info.render.frame++,re===!0&&he.beginShadows();let $=g.state.shadowsArray;Te.render($,T,W),re===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();let Q=f.opaque,j=f.transmissive;if(g.setupLights(),W.isArrayCamera){let te=W.cameras;if(j.length>0)for(let ue=0,_e=te.length;ue<_e;ue++)Fu(Q,j,T,te[ue]);D&&He.render(T);for(let ue=0,_e=te.length;ue<_e;ue++){let Me=te[ue];Ou(f,T,Me,Me.viewport)}}else j.length>0&&Fu(Q,j,T,W),D&&He.render(T),Ou(f,T,W);L!==null&&C===0&&(V.updateMultisampleRenderTarget(L),V.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(x,T,W),vn.resetDefaultState(),P=-1,k=null,v.pop(),v.length>0?(g=v[v.length-1],re===!0&&he.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,y.pop(),f=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,W,$){let Q=z.get(T);Q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),z.get(T.texture).__webglTexture=W,z.get(T.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:$,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,W){let $=z.get(T);$.__webglFramebuffer=W,$.__useDefaultFramebuffer=W===void 0};let wf=N.createFramebuffer();this.setRenderTarget=function(T,W=0,$=0){L=T,b=W,C=$;let Q=!0,j=null,te=!1,ue=!1;if(T){let _e=z.get(T);if(_e.__useDefaultFramebuffer!==void 0)I.bindFramebuffer(N.FRAMEBUFFER,null),Q=!1;else if(_e.__webglFramebuffer===void 0)V.setupRenderTarget(T);else if(_e.__hasExternalTextures)V.rebindTextures(T,z.get(T.texture).__webglTexture,z.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Ie=T.depthTexture;if(_e.__boundDepthTexture!==Ie){if(Ie!==null&&z.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");V.setupDepthRenderbuffer(T)}}let Me=T.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ue=!0);let Ce=z.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(j=Array.isArray(Ce[W])?Ce[W][$]:Ce[W],te=!0):j=T.samples>0&&V.useMultisampledRTT(T)===!1?z.get(T).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[$]:Ce,G.copy(T.viewport),O.copy(T.scissor),Y=T.scissorTest}else G.copy(fe).multiplyScalar(Z).floor(),O.copy(be).multiplyScalar(Z).floor(),Y=ne;if($!==0&&(j=wf),I.bindFramebuffer(N.FRAMEBUFFER,j)&&Q&&I.drawBuffers(T,j),I.viewport(G),I.scissor(O),I.setScissorTest(Y),te){let _e=z.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+W,_e.__webglTexture,$)}else if(ue){let _e=W;for(let Me=0;Me<T.textures.length;Me++){let Ce=z.get(T.textures[Me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,$,_e)}}else if(T!==null&&$!==0){let _e=z.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,$)}P=-1},this.readRenderTargetPixels=function(T,W,$,Q,j,te,ue,_e=0){if(!T||!T.isWebGLRenderTarget)return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ue!==void 0&&(Me=Me[ue]),Me){I.bindFramebuffer(N.FRAMEBUFFER,Me);try{let Ce=T.textures[_e],Ie=Ce.format,Pe=Ce.type;if(!U.textureFormatReadable(Ie))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Pe))return void console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=T.width-Q&&$>=0&&$<=T.height-j&&(T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e),N.readPixels(W,$,Q,j,Ge.convert(Ie),Ge.convert(Pe),te))}finally{let Ce=L!==null?z.get(L).__webglFramebuffer:null;I.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,W,$,Q,j,te,ue,_e=0){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=z.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ue!==void 0&&(Me=Me[ue]),Me){if(W>=0&&W<=T.width-Q&&$>=0&&$<=T.height-j){I.bindFramebuffer(N.FRAMEBUFFER,Me);let Ce=T.textures[_e],Ie=Ce.format,Pe=Ce.type;if(!U.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!U.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.bufferData(N.PIXEL_PACK_BUFFER,te.byteLength,N.STREAM_READ),T.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e),N.readPixels(W,$,Q,j,Ge.convert(Ie),Ge.convert(Pe),0);let mt=L!==null?z.get(L).__webglFramebuffer:null;I.bindFramebuffer(N.FRAMEBUFFER,mt);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Qp(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Be),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,te),N.deleteBuffer(Be),N.deleteSync(xt),te}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,W=null,$=0){let Q=Math.pow(2,-$),j=Math.floor(T.image.width*Q),te=Math.floor(T.image.height*Q),ue=W!==null?W.x:0,_e=W!==null?W.y:0;V.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,ue,_e,j,te),I.unbindTexture()};let Ef=N.createFramebuffer(),Tf=N.createFramebuffer();this.copyTextureToTexture=function(T,W,$=null,Q=null,j=0,te=null){let ue,_e,Me,Ce,Ie,Pe,Be,mt,xt;te===null&&(j!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=j,j=0):te=0);let bt=T.isCompressedTexture?T.mipmaps[te]:T.image;if($!==null)ue=$.max.x-$.min.x,_e=$.max.y-$.min.y,Me=$.isBox3?$.max.z-$.min.z:1,Ce=$.min.x,Ie=$.min.y,Pe=$.isBox3?$.min.z:0;else{let On=Math.pow(2,-j);ue=Math.floor(bt.width*On),_e=Math.floor(bt.height*On),Me=T.isDataArrayTexture?bt.depth:T.isData3DTexture?Math.floor(bt.depth*On):1,Ce=0,Ie=0,Pe=0}Q!==null?(Be=Q.x,mt=Q.y,xt=Q.z):(Be=0,mt=0,xt=0);let ft=Ge.convert(W.format),Ve=Ge.convert(W.type),_t;W.isData3DTexture?(V.setTexture3D(W,0),_t=N.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(V.setTexture2DArray(W,0),_t=N.TEXTURE_2D_ARRAY):(V.setTexture2D(W,0),_t=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,W.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,W.unpackAlignment);let Nt=N.getParameter(N.UNPACK_ROW_LENGTH),ke=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Le=N.getParameter(N.UNPACK_SKIP_PIXELS),xn=N.getParameter(N.UNPACK_SKIP_ROWS),Yl=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,bt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,bt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ce),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Pe);let Pa=T.isDataArrayTexture||T.isData3DTexture,wi=W.isDataArrayTexture||W.isData3DTexture;if(T.isDepthTexture){let On=z.get(T),Ss=z.get(W),si=z.get(On.__renderTarget),ql=z.get(Ss.__renderTarget);I.bindFramebuffer(N.READ_FRAMEBUFFER,si.__webglFramebuffer),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,ql.__webglFramebuffer);for(let ws=0;ws<Me;ws++)Pa&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,z.get(T).__webglTexture,j,Pe+ws),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,z.get(W).__webglTexture,te,xt+ws)),N.blitFramebuffer(Ce,Ie,ue,_e,Be,mt,ue,_e,N.DEPTH_BUFFER_BIT,N.NEAREST);I.bindFramebuffer(N.READ_FRAMEBUFFER,null),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||T.isRenderTargetTexture||z.has(T)){let On=z.get(T),Ss=z.get(W);I.bindFramebuffer(N.READ_FRAMEBUFFER,Ef),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,Tf);for(let si=0;si<Me;si++)Pa?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,On.__webglTexture,j,Pe+si):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,On.__webglTexture,j),wi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ss.__webglTexture,te,xt+si):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ss.__webglTexture,te),j!==0?N.blitFramebuffer(Ce,Ie,ue,_e,Be,mt,ue,_e,N.COLOR_BUFFER_BIT,N.NEAREST):wi?N.copyTexSubImage3D(_t,te,Be,mt,xt+si,Ce,Ie,ue,_e):N.copyTexSubImage2D(_t,te,Be,mt,Ce,Ie,ue,_e);I.bindFramebuffer(N.READ_FRAMEBUFFER,null),I.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else wi?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(_t,te,Be,mt,xt,ue,_e,Me,ft,Ve,bt.data):W.isCompressedArrayTexture?N.compressedTexSubImage3D(_t,te,Be,mt,xt,ue,_e,Me,ft,bt.data):N.texSubImage3D(_t,te,Be,mt,xt,ue,_e,Me,ft,Ve,bt):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,te,Be,mt,ue,_e,ft,Ve,bt.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,te,Be,mt,bt.width,bt.height,ft,bt.data):N.texSubImage2D(N.TEXTURE_2D,te,Be,mt,ue,_e,ft,Ve,bt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Nt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ke),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),N.pixelStorei(N.UNPACK_SKIP_ROWS,xn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Yl),te===0&&W.generateMipmaps&&N.generateMipmap(_t),I.unbindTexture()},this.initRenderTarget=function(T){z.get(T).__webglFramebuffer===void 0&&V.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?V.setTextureCube(T,0):T.isData3DTexture?V.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?V.setTexture2DArray(T,0):V.setTexture2D(T,0),I.unbindTexture()},this.resetState=function(){b=0,C=0,L=null,I.reset(),vn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}};var Nm={type:"change"},yu={type:"start"},Om={type:"end"},Nl=new yi,Um=new gn,w_=Math.cos(70*cr.DEG2RAD),Ct=new A,nn=2*Math.PI,ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_u=1e-6,Ul=class extends pa{constructor(e,t=null){super(e,t),this.state=ct.NONE,this.target=new A,this.cursor=new A,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bi.ROTATE,MIDDLE:Bi.DOLLY,RIGHT:Bi.PAN},this.touches={ONE:ki.ROTATE,TWO:ki.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new A,this._lastQuaternion=new en,this._lastTargetPosition=new A,this._quat=new en().setFromUnitVectors(e.up,new A(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nr,this._sphericalDelta=new nr,this._scale=1,this._panOffset=new A,this._rotateStart=new ee,this._rotateEnd=new ee,this._rotateDelta=new ee,this._panStart=new ee,this._panEnd=new ee,this._panDelta=new ee,this._dollyStart=new ee,this._dollyEnd=new ee,this._dollyDelta=new ee,this._dollyDirection=new A,this._mouse=new ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=T_.bind(this),this._onPointerDown=E_.bind(this),this._onPointerUp=A_.bind(this),this._onContextMenu=N_.bind(this),this._onMouseWheel=P_.bind(this),this._onKeyDown=I_.bind(this),this._onTouchStart=L_.bind(this),this._onTouchMove=D_.bind(this),this._onMouseDown=R_.bind(this),this._onMouseMove=C_.bind(this),this._interceptControlDown=U_.bind(this),this._interceptControlUp=O_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Nm),this.update(),this.state=ct.NONE}update(e=null){let t=this.object.position;Ct.copy(t).sub(this.target),Ct.applyQuaternion(this._quat),this._spherical.setFromVector3(Ct),this.autoRotate&&this.state===ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),s<-Math.PI?s+=nn:s>Math.PI&&(s-=nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ct.setFromSpherical(this._spherical),Ct.applyQuaternion(this._quatInverse),t.copy(this.target).add(Ct),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ct.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new A(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new A(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ct.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Nl.origin.copy(this.object.position),Nl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Nl.direction))<w_?this.object.lookAt(this.target):(Um.setFromNormalAndCoplanarPoint(this.object.up,this.target),Nl.intersectPlane(Um,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_u||this._lastTargetPosition.distanceToSquared(this.target)>_u?(this.dispatchEvent(Nm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?nn/60*this.autoRotateSpeed*e:nn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Ct.setFromMatrixColumn(t,0),Ct.multiplyScalar(-e),this._panOffset.add(Ct)}_panUp(e,t){this.screenSpacePanning===!0?Ct.setFromMatrixColumn(t,1):(Ct.setFromMatrixColumn(t,0),Ct.crossVectors(this.object.up,Ct)),Ct.multiplyScalar(e),this._panOffset.add(Ct)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ct.copy(s).sub(this.target);let r=Ct.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/t.clientHeight),this._rotateUp(nn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function E_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function T_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function A_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Om),this.state=ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function R_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ct.DOLLY;break;case Bi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}break;case Bi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ct.PAN}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(yu)}function C_(i){switch(this.state){case ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function P_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ct.NONE||(i.preventDefault(),this.dispatchEvent(yu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Om))}function I_(i){this.enabled!==!1&&this._handleKeyDown(i)}function L_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ki.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ct.TOUCH_ROTATE;break;case ki.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ct.TOUCH_PAN;break;default:this.state=ct.NONE}break;case 2:switch(this.touches.TWO){case ki.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ct.TOUCH_DOLLY_PAN;break;case ki.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ct.TOUCH_DOLLY_ROTATE;break;default:this.state=ct.NONE}break;default:this.state=ct.NONE}this.state!==ct.NONE&&this.dispatchEvent(yu)}function D_(i){switch(this._trackPointer(i),this.state){case ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ct.NONE}}function N_(i){this.enabled!==!1&&i.preventDefault()}function U_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function O_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Mt=(i,e={})=>new Ze({color:i,roughness:.85,...e}),Yt=(i,e,t,n=0)=>(i.position.set(e,n,-t),i);function ot(i,{w:e=256,h:t=128,bg:n="#ffffff",fg:s="#222222",font:r="bold 54px system-ui",border:a=null}={}){let o=document.createElement("canvas");o.width=e,o.height=t;let l=o.getContext("2d"),c=u=>{l.clearRect(0,0,e,t),n&&(l.fillStyle=n,l.fillRect(0,0,e,t)),a&&(l.strokeStyle=a,l.lineWidth=10,l.strokeRect(5,5,e-10,t-10)),l.fillStyle=s,l.font=r,l.textAlign="center",l.textBaseline="middle";let d=[].concat(u);d.forEach((p,m)=>l.fillText(p,e/2,t/2+(m-(d.length-1)/2)*t/(d.length+.6))),h.needsUpdate=!0},h=new Zr(o);return h.colorSpace=Kt,c(i),h.redraw=c,h}function Dt(i,e,t,n=.3,s=null){let r=new J(new $e(e.maxX-e.minX,e.maxY-e.minY),new Ze({color:t,roughness:.7,map:s}));return r.rotation.x=-Math.PI/2,Yt(r,(e.minX+e.maxX)/2,(e.minY+e.maxY)/2,n),r.receiveShadow=!0,i.add(r),r}function pr(i){let e=new st,t=new J(new Ee(30,10,46),Mt(i,{roughness:.45}));t.position.y=9;let n=new J(new Ee(25,9,24),Mt("#dfe8ee",{roughness:.3}));n.position.set(0,18,2);let s=new J(new Ee(26,1.5,22),Mt(i,{roughness:.45}));s.position.set(0,23,2),e.add(t,n,s);for(let[r,a]of[[-14,-14],[14,-14],[-14,15],[14,15]]){let o=new J(new Et(5.5,5.5,4,18),Mt("#222a2e"));o.rotation.z=Math.PI/2,o.position.set(r,5.5,a),e.add(o)}for(let r of[-10,10]){let a=new J(new Ee(6,3,1),new Ze({color:"#b3261e",emissive:"#000000"}));a.position.set(r,11,23.2),e.add(a),(e.userData.tails||=[]).push(a);let o=new J(new Ee(6,3,1),Mt("#fff7d6",{emissive:"#665c33"}));o.position.set(r,11,-23.2),e.add(o)}return e.traverse(r=>{r.isMesh&&(r.castShadow=!0)}),e}function Fm(i,e,t,n,s=!1){let r=new st,a=new J(new Ee(i,34,e),Mt(t));a.position.y=17;let o;s?(o=new J(new Ee(i+6,4,e+6),Mt(n)),o.position.y=36):(o=new J(new Oi(Math.hypot(i,e)/2*1.02,26,4),Mt(n)),o.rotation.y=Math.PI/4,o.scale.set(i/Math.hypot(i,e)*1.41,1,e/Math.hypot(i,e)*1.41),o.position.y=47);let l=new J(new Ee(9,18,1),Mt("#7a5236"));l.position.set(0,9,e/2+.3),r.add(a,o,l);for(let c of[-i/3,i/3]){let h=new J(new Ee(10,9,1),Mt("#a9c7d8",{roughness:.2}));h.position.set(c,20,e/2+.3),r.add(h)}return r.traverse(c=>{c.isMesh&&(c.castShadow=!0,c.receiveShadow=!0)}),r}function Ol(i=1){let e=new st,t=new J(new Et(2.5*i,3*i,18*i,8),Mt("#7b5a3c"));t.position.y=9*i;let n=new J(new Qs(15*i,0),Mt("#4f9a4a",{flatShading:!0}));return n.position.y=30*i,e.add(t,n),e.traverse(s=>{s.isMesh&&(s.castShadow=!0)}),e}function zi(i,e,t,n,s,{w:r=22,h:a=22,shape:o="rect",height:l=40}={}){let c=new st,h=new J(new Et(1,1,l,8),Mt("#9aa3a8"));h.position.y=l/2,c.add(h);let u=o=="octagon"?new tn(r/2,8):new $e(r,a),d=new J(u,new Ze({map:s,side:Tt}));return o=="octagon"&&(d.rotation.z=Math.PI/8),d.position.set(0,l+a/2-2,1.2),c.add(d),c.rotation.y=n,c.traverse(p=>{p.isMesh&&(p.castShadow=!0)}),i.add(Yt(c,e,t)),c}function km(i){let{scene:e,world:t}=i,n=new J(new $e(t.width+600,t.height+600),Mt("#93c47d"));n.rotation.x=-Math.PI/2,Yt(n,t.center.x,t.center.y,0),n.receiveShadow=!0,e.add(n);let s=Mt("#4b5357",{roughness:.95});for(let x of t.roads){let S=new J(new $e(x.maxX-x.minX,x.maxY-x.minY),s);S.rotation.x=-Math.PI/2,Yt(S,(x.minX+x.maxX)/2,(x.minY+x.maxY)/2,.4),S.receiveShadow=!0,e.add(S)}let r=new J(new tn(it.outer,72),s);r.rotation.x=-Math.PI/2,Yt(r,it.x,it.y,.8),r.receiveShadow=!0,e.add(r);let a=new J(new Et(it.island,it.island,3,48),Mt("#d7dcd9"));e.add(Yt(a,it.x,it.y,1.5));let o=new J(new Et(it.island-3,it.island-3,3.2,48),Mt("#7fb768"));e.add(Yt(o,it.x,it.y,1.6)),e.add(Yt(Ol(1.2),it.x,it.y,3)),B_(e,t,s);let l=[];for(let x of t.lineShapes){let S=Math.hypot(x.x2-x.x1,x.y2-x.y1)+2,b=(x.x2-x.x1)/(S-2||1),C=(x.y2-x.y1)/(S-2||1),L=-C,P=b,k=x.x,G=x.y,O=S/2,Y=1,H=[[-O,-Y],[O,-Y],[O,Y],[-O,Y]].map(([X,B])=>[k+b*X+L*B,G+C*X+P*B,(x.z1||0)+((x.z2||0)-(x.z1||0))*(X+O)/(2*O)]);for(let X of[0,1,2,0,2,3])l.push(H[X][0],H[X][2]+1.6,-H[X][1])}let c=new Ye;c.setAttribute("position",new ye(l,3)),c.computeVertexNormals(),e.add(new J(c,new ut({color:"#f4f4f0",side:Tt}))),Dt(e,t.stopLines.lights,"#f4f4f0",1.6),Dt(e,t.stopLines.stopSign,"#f4f4f0",1.6),i.lightPad=Dt(e,t.pads.lights,"#d9443a",1.2),Dt(e,t.pads.school,"#e8c22a",1.2,ot(["SCHOOL","ZONE"],{w:512,h:128,bg:"#e8c22a",fg:"#5a4500",font:"bold 44px system-ui"}));let h=ot("STOP",{w:256,h:256,bg:"#d9443a",fg:"#ffffff",font:"bold 70px system-ui"});h.rotation=Math.PI/2,h.center.set(.5,.5),Dt(e,t.pads.stop,"#ffffff",1.2,h),Dt(e,t.pads.bay,"#3b63c9",1.2,ot("P",{w:192,h:128,bg:"#3b63c9",fg:"#ffffff",font:"bold 100px system-ui"}));let u=ot("RAMP",{w:256,h:160,bg:"#3b63c9",fg:"#ffffff",font:"bold 64px system-ui"});u.rotation=Math.PI,u.center.set(.5,.5),Dt(e,t.pads.ramp,"#ffffff",1.2,u),Dt(e,{minX:-110,minY:-248,maxX:-70,maxY:-202},"#ffffff",1.2,ot("START",{w:256,h:128,bg:"#4b5357",fg:"#f4f4f0",font:"bold 60px system-ui"})),t.walls.forEach((x,S)=>{let b=x.maxX-x.minX,C=x.maxY-x.minY;if(x.kind=="wall"){let L=new J(new Ee(b,24,C),Mt("#b9bcb5"));L.castShadow=L.receiveShadow=!0,e.add(Yt(L,(x.minX+x.maxX)/2,(x.minY+x.maxY)/2,12))}else{let L=pr(Bm[S*5%Bm.length]);b>C?(L.scale.set(C/30,1,b/46),L.rotation.y=Math.PI/2):L.scale.set(b/30,1,C/46),e.add(Yt(L,(x.minX+x.maxX)/2,(x.minY+x.maxY)/2))}}),Dt(e,{minX:-620,minY:-115,maxX:-500,maxY:-65},"#8d9397",.3);let d=new st,p=new J(new Et(1.4,1.4,52,10),Mt("#59636a"));p.position.y=26;let m=new J(new Ee(10,28,7),Mt("#20272b"));m.position.set(0,50,0),d.add(p,m),i.lamps={},[["Red","#ff3b30",59],["Yellow","#ffb000",50],["Green","#30d158",41]].forEach(([x,S,b])=>{let C=new J(new tn(3.3,20),new Ze({color:"#2b2f31",emissive:"#000000"}));C.position.set(0,b,3.6),C.userData.on=S,d.add(C),i.lamps[x]=C}),i.countdownTex=ot("",{w:128,h:96,bg:"#111417",fg:"#ff3b30",font:"bold 64px ui-monospace, monospace"});let _=new J(new $e(10,7.5),new ut({map:i.countdownTex}));_.position.set(0,31,1.2),d.add(_),d.traverse(x=>{x.isMesh&&(x.castShadow=!0)}),e.add(Yt(d,392,62)),zi(e,-392,240,Math.PI/2,ot("STOP",{w:256,h:256,bg:"#d9443a",fg:"#ffffff",font:"bold 78px system-ui",border:"#ffffff"}),{w:22,h:22,shape:"octagon"}),zi(e,-52,240,Math.PI/2,ot(["SCHOOL","ZONE","30%"],{w:256,h:300,bg:"#ffd21f",fg:"#1d1d1d",font:"bold 52px system-ui",border:"#1d1d1d"}),{w:20,h:24}),zi(e,268,238,Math.PI/2,ot("\u21BB",{w:256,h:256,bg:"#1f6fd1",fg:"#ffffff",font:"bold 170px system-ui"}),{w:18,h:18}),zi(e,-472,-212,Math.PI,ot(["RAMP","\u21BB"],{w:256,h:300,bg:"#1f6fd1",fg:"#ffffff",font:"bold 70px system-ui",border:"#ffffff"}),{w:18,h:22}),zi(e,-478,-628,Math.PI,ot(["MERGE","\u2935"],{w:256,h:300,bg:"#ffd21f",fg:"#1d1d1d",font:"bold 60px system-ui",border:"#1d1d1d"}),{w:18,h:22});let f=Fm(170,70,"#e9dcc3","#3b6e9c",!0);e.add(Yt(f,-180,175));let g=new J(new $e(70,16),new ut({map:ot("GEARS PRIMARY",{w:512,h:112,bg:"#ffffff",fg:"#3b6e9c",font:"bold 56px system-ui"})}));g.position.set(-180,30,-(175-35.6)),e.add(g);let y=[[200,-90,70,55,"#f3efe6","#b5523b"],[290,90,60,55,"#dfe9ef","#6d7b85"],[40,10,70,60,"#f1e3d3","#8a4f3d"],[-260,-60,70,60,"#e7eedf","#b5523b"],[-250,420,70,55,"#f3efe6","#6d7b85"],[-80,420,60,55,"#dfe9ef","#b5523b"],[320,420,70,55,"#f1e3d3","#6d7b85"],[0,-370,70,45,"#e7eedf","#8a4f3d"],[40,-480,70,45,"#f3efe6","#b5523b"],[-600,-25,55,55,"#dfe9ef","#8a4f3d"],[-590,130,55,60,"#f3efe6","#6d7b85"],[-420,420,70,55,"#e7eedf","#8a4f3d"]];for(let[x,S,b,C,L,P]of y)e.add(Yt(Fm(b,C,L,P),x,S));let v=[[-330,60],[-120,40],[250,150],[330,190],[330,-150],[-60,-130],[100,-150],[-335,-285],[540,-230],[540,30],[540,280],[-100,-370],[330,-335],[450,430],[-560,420],[-600,-260],[20,430],[-640,300],[-580,-540],[-200,-540],[20,-560],[-460,-790],[-160,-790],[120,-800],[75,-600]];for(let[x,S]of v)e.add(Yt(Ol(.9+(x*7+S)%5/10),x,S));t.steps.forEach((x,S)=>{let b=ot(String(S+1),{w:128,h:128,bg:null,fg:"#ffffff",font:"bold 80px system-ui"}),C=new J(new tn(9,28),new ut({color:"#087c79"})),L=new J(new $e(14,14),new ut({map:b,transparent:!0}));L.position.z=.1;let P=new st;P.add(C,L),P.rotation.x=-Math.PI/2;let[k,G]=F_[S];e.add(Yt(P,k,G,1))}),i.leadCar=pr("#2f6fd1"),e.add(i.leadCar)}var F_=[[340,-180],[370,-130],[370,120],[330,225],[-10,225],[-330,225],[-375,190],[-530,-180],[-280,-230],[-300,-610],[125,-610]],Bm=["#c96f3b","#6b7c8a","#e3e5e2","#2f4f6f","#a33b3b","#3c6e4f","#d8b04a"];function B_(i,e,t){let n=Mt("#c3c7c1"),s=Mt("#e4e7e2"),r=e.ribbonHalf;for(let a of e.ribbons){let o=a.pts,l=(m,_)=>{let f=o[Math.max(0,m-1)],g=o[Math.min(o.length-1,m+1)],y=Math.hypot(g.x-f.x,g.y-f.y),v=(g.y-f.y)/y,x=-(g.x-f.x)/y;return[o[m].x+v*_,o[m].y+x*_]},c=[],h=[],u=[],d=(m,_,f,g,y)=>m.push(..._,...f,...g,..._,...g,...y);for(let m=1;m<o.length;m++){let _=o[m-1].z,f=o[m].z,[g,y,v,x]=[l(m-1,-r),l(m-1,r),l(m,-r),l(m,r)],S=([b,C],L)=>[b,L,-C];if(d(c,S(g,_+.6),S(y,_+.6),S(x,f+.6),S(v,f+.6)),Math.max(_,f)>1){for(let[b,C]of[[g,v],[y,x]])d(h,S(b,_+.6),S(C,f+.6),S(C,Math.max(0,f-4)),S(b,Math.max(0,_-4)));d(h,S(g,Math.max(0,_-4)),S(v,Math.max(0,f-4)),S(x,Math.max(0,f-4)),S(y,Math.max(0,_-4)))}if(Math.max(_,f)>3)for(let b of[-r-1,r+1]){let C=l(m-1,b),L=l(m,b);d(u,S(C,_+.6),S(L,f+.6),S(L,f+7.6),S(C,_+7.6))}}for(let[m,_]of[[c,t],[h,n],[u,s]]){if(!m.length)continue;let f=new Ye;f.setAttribute("position",new ye(m,3)),f.computeVertexNormals();let g=new J(f,_.clone());g.material.side=Tt,g.castShadow=!0,g.receiveShadow=!0,i.add(g)}let p=(m,_)=>[[0,0],[10,0],[-10,0],[0,10],[0,-10],[7,7],[-7,7],[7,-7],[-7,-7]].every(([f,g])=>!e.surfaceAt(m+f,_+g,0).ok);o.forEach((m,_)=>{if(m.z<10||_%8||!p(m.x,m.y))return;let f=new J(new Et(4,5,m.z-4,12),n);f.castShadow=!0,i.add(Yt(f,m.x,m.y,(m.z-4)/2))})}}function Hm(i,e){let t=e.dyn;if(!t)return;let n=t.light(t.time);for(let[l,c]of Object.entries(i.lamps)){let h=l==n.color;c.material.color.set(h?c.userData.on:"#2b2f31"),c.material.emissive.set(h?c.userData.on:"#000000")}i.lightPad.material.color.set({Red:"#d9443a",Yellow:"#ffb000",Green:"#3fae49"}[n.color]);let s=Math.ceil(n.remaining),r=n.color+s;if(i.countdownKey!=r){i.countdownKey=r;let l={Red:"#ff3b30",Yellow:"#ffb000",Green:"#30d158"}[n.color],c=i.countdownTex.image.getContext("2d");c.fillStyle="#111417",c.fillRect(0,0,128,96),c.fillStyle=l,c.font="bold 64px ui-monospace, monospace",c.textAlign="center",c.textBaseline="middle",c.fillText(String(s),64,50),i.countdownTex.needsUpdate=!0}let a=t.car;i.leadCar.visible=!0,i.leadCar.position.set(a.x,0,-a.y),i.leadCar.rotation.y=-a.heading;let o=a.state=="braking"||a.state=="waiting";for(let l of i.leadCar.userData.tails)l.material.emissive.set(o?"#ff2a1a":"#000000")}var Jn=(i,e={})=>new Ze({color:i,roughness:.85,...e}),Gi=(i,e,t,n=0)=>(i.position.set(e,n,-t),i);function zm(i,e,t){let n=i.length,s=i[t?(e-1+n)%n:Math.max(0,e-1)],r=i[t?(e+1)%n:Math.min(n-1,e+1)],a=r.x-s.x,o=r.y-s.y,l=Math.hypot(a,o)||1;return{x:o/l,y:-a/l}}function Mi(i,e,t,n,{closed:s=!1,colorAt:r=null}={}){let a=[],o=[],l=i.length,c=s?l:l-1;for(let u=0;u<c;u++){let d=(u+1)%l,p=zm(i,u,s),m=zm(i,d,s),_=(x,S,b)=>[x.x+S.x*b,n,-(x.y+S.y*b)],f=_(i[u],p,e),g=_(i[u],p,t),y=_(i[d],m,t),v=_(i[d],m,e);if(a.push(...f,...g,...y,...f,...y,...v),r){let x=r(u);for(let S=0;S<6;S++)o.push(x.r,x.g,x.b)}}let h=new Ye;return h.setAttribute("position",new ye(a,3)),r&&h.setAttribute("color",new ye(o,3)),h.computeVertexNormals(),h}function Qn(i,e,t=!0){let n=new J(i,e);return n.receiveShadow=t,n}function Gm(i){let{scene:e,world:t}=i,n=t.trackHalf,s=t.pitHalf,r=t.centre.slice(0,-1),a=Qn(new $e(t.width+900,t.height+900),Jn("#7fb86a"));a.rotation.x=-Math.PI/2,e.add(Gi(a,t.center.x,t.center.y,0));let o=Jn("#474e52",{roughness:.95,side:Tt}),l=new ut({color:"#f4f4f0",side:Tt});e.add(Qn(Mi(r,-n-14,n+14,.2,{closed:!0}),Jn("#b9b39f",{side:Tt}))),e.add(Qn(Mi(r,-n,n,.5,{closed:!0}),o));let c=new Ae("#d9443a"),h=new Ae("#f4f4f0"),u=new Ae("#b9b39f"),d=B=>Math.abs(r[(B+1)%r.length].h-r[B].h)>1e-4,p=B=>d(B)?Math.floor(r[B].s/10)%2?c:h:u,m=new Ze({vertexColors:!0,roughness:.8,side:Tt});e.add(Qn(Mi(r,-n-9,-n-1,.55,{closed:!0,colorAt:p}),m)),e.add(Qn(Mi(r,n+1,n+9,.55,{closed:!0,colorAt:p}),m)),e.add(Qn(Mi(r,-n-1,-n+1,.7,{closed:!0}),l)),e.add(Qn(Mi(r,n-1,n+1,.7,{closed:!0}),l));let _=(B,K)=>{let Z=Math.ceil(Math.hypot(K.x-B.x,K.y-B.y)/5);return Array.from({length:Z+1},(de,pe)=>({x:B.x+(K.x-B.x)*pe/Z,y:B.y+(K.y-B.y)*pe/Z}))},f=_(...t.pitEntry),g=_(...t.pitLane);for(let B of[f,g])e.add(Qn(Mi(B,-s,s,.45),o)),e.add(Qn(Mi(B,s-1,s+1,.65),l));e.add(Qn(Mi(g,-s-1,-s+1,.65),l));let y=ot("",{w:1024,h:128,bg:"#e8c22a"});{let B=y.image.getContext("2d");B.fillStyle="#5a4500",B.font="bold 70px system-ui",B.textAlign="center",B.textBaseline="middle",B.fillText("PIT LANE 30%",330,66),y.needsUpdate=!0}Dt(e,t.pads.pit,"#e8c22a",.8,y),Dt(e,t.pads.box,"#3b63c9",.9,ot("BOX",{w:256,h:128,bg:"#3b63c9",fg:"#ffffff",font:"bold 90px system-ui"}));let v=t.walls[0],x=new J(new Ee(v.maxX-v.minX,22,v.maxY-v.minY),Jn("#c9ccc6"));x.castShadow=!0,e.add(Gi(x,(v.minX+v.maxX)/2,(v.minY+v.maxY)/2,11));let S=new st,b=new J(new Ee(360,40,50),Jn("#e9ecef"));b.position.y=20,S.add(b);for(let B=0;B<6;B++){let K=new J(new $e(46,28),Jn(["#2f6fd1","#d92d20","#087c79","#e5a14b","#5b5f97","#3c6e4f"][B]));K.position.set(-150+B*60,14,25.2),S.add(K)}let C=new J(new $e(200,22),new ut({map:ot("ROBOT LAB GRAND PRIX",{w:1024,h:112,bg:"#1d2b31",fg:"#ffffff",font:"bold 64px system-ui"})}));C.position.set(0,52,25.5),S.add(C),S.traverse(B=>{B.isMesh&&(B.castShadow=!0,B.receiveShadow=!0)}),e.add(Gi(S,90,-470));let L=ot("",{w:64,h:512,bg:"#ffffff"});{let B=L.image.getContext("2d");for(let K=0;K<32;K++)for(let Z=0;Z<4;Z++)(K+Z)%2&&(B.fillStyle="#111",B.fillRect(Z*16,K*16,16,16));L.needsUpdate=!0}Dt(e,{minX:t.finishX-3,maxX:t.finishX+3,minY:-300-n,maxY:-300+n},"#ffffff",.9,L),i.gridPad=Dt(e,t.pads.grid,"#d9443a",.9);let P=new J(new $e(36,52),new ut({color:"#f4f4f0",wireframe:!0}));P.rotation.x=-Math.PI/2,e.add(Gi(P,t.start.x,t.start.y,.85));let k=new st;for(let B of[-1,1]){let K=new J(new Ee(4,70,4),Jn("#3a4146"));K.position.set(0,35,B*(n+14)),k.add(K)}let G=new J(new Ee(6,14,2*n+34),Jn("#20272b"));G.position.y=66,k.add(G),i.startLights=[];for(let B=0;B<5;B++){let K=new J(new tn(4,20),new Ze({color:"#2b2f31",emissive:"#000000"}));K.rotation.y=-Math.PI/2,K.position.set(-3.2,66,-28+B*14),k.add(K),i.startLights.push(K)}k.traverse(B=>{B.isMesh&&(B.castShadow=!0)}),e.add(Gi(k,t.finishX+6,-300));let O=(B,K,Z,de)=>{let pe=new st;for(let me=0;me<4;me++){let Se=new J(new Ee(Z,8+me*8,12),Jn("#9aa3a8"));Se.position.set(0,(8+me*8)/2,-me*12),pe.add(Se)}let fe=new J(new Ee(Z+6,2,56),Jn("#1f6fd1"));fe.position.set(0,56,-18),pe.add(fe);let be=new $r(new Ee(5,7,4),new Ze({roughness:.8}),Math.floor(Z/7)*4),ne=new De,ae=["#e5a14b","#d92d20","#2f6fd1","#f4f4f0","#087c79","#ffd21f","#7c4dbb"],re=0;for(let me=0;me<4;me++)for(let Se=0;Se<Math.floor(Z/7);Se++)ne.makeTranslation(-Z/2+4+Se*7,8+me*8+3.5,-me*12),be.setMatrixAt(re,ne),be.setColorAt(re,new Ae(ae[(Se*3+me*5+Se*Se%7)%ae.length])),re++;pe.add(be),pe.traverse(me=>{me.isMesh&&(me.castShadow=!0)}),pe.rotation.y=de,e.add(Gi(pe,B,K))};O(-80,-200,260,Math.PI),O(470,-120,200,Math.PI/2),O(-200,200,260,0),zi(e,-120,-300-n-18,0,ot(["PIT","\u2198"],{w:256,h:300,bg:"#ffd21f",fg:"#1d1d1d",font:"bold 80px system-ui",border:"#1d1d1d"}),{w:18,h:22}),zi(e,t.finishX,-300+n+22,0,ot(["FINISH"],{w:256,h:128,bg:"#111",fg:"#fff",font:"bold 60px system-ui"}),{w:26,h:13,height:30});let Y=[[-640,-380],[-660,-150],[-640,80],[-520,230],[-350,260],[-60,260],[120,240],[300,220],[500,140],[520,-40],[520,-260],[420,-470],[-300,-500],[-480,-480],[-620,-520],[-150,-520],[80,120],[-40,-150]];for(let[B,K]of Y)e.add(Gi(Ol(.9+((B*7+K)%5+5)%5/10),B,K));let H=[[-405,-250],[395,-200],[130,40],[-60,-40],[-560,-200],[-300,-360],[130,-350]];t.steps.forEach((B,K)=>{let Z=ot(String(K+1),{w:128,h:128,bg:null,fg:"#ffffff",font:"bold 80px system-ui"}),de=new J(new tn(9,28),new ut({color:"#087c79"})),pe=new J(new $e(14,14),new ut({map:Z,transparent:!0}));pe.position.z=.1;let fe=new st;fe.add(de,pe),fe.rotation.x=-Math.PI/2,e.add(Gi(fe,...H[K],1))});let X=pr("#d92d20");X.scale.set(.75,.75,.75),X.traverse(B=>{B.isMesh&&(B.material=B.material.clone(),Object.assign(B.material,{transparent:!0,opacity:.45,depthWrite:!1}),B.castShadow=!1)}),e.add(X),i.rival=X}function Vm(i,e){let t=e.dyn;if(!t)return;let n=t.lightsOn();i.startLights.forEach((o,l)=>{let c=l<n;o.material.color.set(c?"#ff3b30":"#2b2f31"),o.material.emissive.set(c?"#ff1a0a":"#000000")}),i.gridPad.material.color.set(t.out()?"#3fae49":"#d9443a");let s=t.rival(),r=i.world.rivalAt(s.s),a=24;i.rival.visible=t.out()&&!(s.done&&s.s>260),i.rival.position.set(r.x-Math.cos(r.h)*a,0,-(r.y+Math.sin(r.h)*a)),i.rival.rotation.y=-r.h}var ei=(i,e={})=>new Ze({color:i,roughness:.8,...e}),hn=(i,e,t,n=0)=>(i.position.set(e,n,-t),i);function mr(i,e,t,n=.2){let s=new J(new $e(e.maxX-e.minX,e.maxY-e.minY),ei(t,{roughness:.35,metalness:.05}));return s.rotation.x=-Math.PI/2,s.receiveShadow=!0,i.add(hn(s,(e.minX+e.maxX)/2,(e.minY+e.maxY)/2,n)),s}function k_(i,e,t=.35){let n=[];for(let r=Math.ceil(e.minX/40)*40;r<=e.maxX;r+=40)n.push(r,t,-e.minY,r,t,-e.maxY);for(let r=Math.ceil(e.minY/40)*40;r<=e.maxY;r+=40)n.push(e.minX,t,-r,e.maxX,t,-r);let s=new Ye;s.setAttribute("position",new ye(n,3)),i.add(new cs(s,new Yn({color:"#c8c1b2"})))}function Wm(i){let{scene:e,world:t}=i;e.background=new Ae("#1d2731");let n=t.rooms,s=new J(new $e(t.width+500,t.height+500),ei("#2c3843"));s.rotation.x=-Math.PI/2,s.receiveShadow=!0,e.add(hn(s,t.center.x,t.center.y,-.1)),mr(e,n.dock,"#c9cdc9"),mr(e,n.corridor,"#ece6da"),mr(e,n.hall,"#e9e2d3"),mr(e,n.vault,"#dde5ea"),mr(e,n.escape,"#ece6da");for(let b of[n.dock,n.corridor,n.hall,n.vault,n.escape])k_(e,b);Dt(e,t.startPad,"#c9cdc9",.3,ot(["START"],{w:256,h:256,bg:"#c9cdc9",fg:"#4d5a63",font:"bold 64px system-ui",border:"#e5a14b"}));let r=pr("#f4f4f0");r.scale.set(1.3,1.3,1.6),r.rotation.y=Math.PI/2,e.add(hn(r,290,40));for(let b of t.plates){let C=new J(new Ee(38,1.2,38),b.trap?ei("#d9443a",{emissive:"#4a0d08",roughness:.5}):ei("#f7f4ee",{roughness:.3}));C.receiveShadow=!0,e.add(hn(C,(b.minX+b.maxX)/2,(b.minY+b.maxY)/2,.6))}mr(e,n.plates,"#8b8578",.1);let a=ei("#3d4f5c",{roughness:.7}),o=ei("#c9a227",{roughness:.4,metalness:.6}),l=t.wallHeight;for(let b of t.walls){let C=b.maxX-b.minX,L=b.maxY-b.minY,P=new J(new Ee(C,l,L),a);P.castShadow=P.receiveShadow=!0,e.add(hn(P,(b.minX+b.maxX)/2,(b.minY+b.maxY)/2,l/2));let k=new J(new Ee(C+.4,1.4,L+.4),o);e.add(hn(k,(b.minX+b.maxX)/2,(b.minY+b.maxY)/2,l+.7))}let c=[["#e5a14b","#2f6fd1"],["#087c79","#ffd21f"],["#7c4dbb","#f4f4f0"],["#d9443a","#1d2b31"],["#3c6e4f","#e5a14b"]],h=(b,C,L,[P,k],G)=>{let O=ot("",{w:128,h:96,bg:P}),Y=O.image.getContext("2d");Y.fillStyle=k,G%2?(Y.beginPath(),Y.arc(64,48,28,0,Math.PI*2),Y.fill()):Y.fillRect(20,30,88,36),O.needsUpdate=!0;let H=new st,X=new J(new Ee(26,20,1),o),B=new J(new $e(22,16),new Ze({map:O}));B.position.z=.6,H.add(X,B),H.rotation.y=L,e.add(hn(H,b,C,17))};[40,260,320,380,440].forEach((b,C)=>h(b,437,0,c[C],C)),[300,360,420].forEach((b,C)=>h(b,363,Math.PI,c[(C+2)%5],C+1)),h(3,300,Math.PI/2,c[3],2),h(237,260,-Math.PI/2,c[1],1);let u=ei("#20272b");for(let b of[68,132]){let C=new J(new Ee(4,22,4),u);C.castShadow=!0,e.add(hn(C,b,t.laserY,11))}i.beams=[5,11,17].map(b=>{let C=new J(new Ee(60,.8,.8),new ut({color:"#ff2a1a",transparent:!0,opacity:.9}));return e.add(hn(C,100,t.laserY,b)),C}),i.laserPad=Dt(e,t.laserPad,"#d9443a",.4);let d=new st,p=new J(new Et(11,12,22,24),ei("#2f4f6f",{roughness:.5}));p.position.y=11;let m=new J(new qn(9,20,14,0,Math.PI*2,0,Math.PI/2),ei("#dfe8ee",{roughness:.3}));m.position.y=22;let _=new J(new Ee(6,4,3),new Ze({color:"#ffe680",emissive:"#ffcc33"}));_.position.set(0,25,-8);let f=new J(new $e(10,6),new ut({map:ot("SECURITY",{w:256,h:128,bg:"#ffd21f",fg:"#1d1d1d",font:"bold 44px system-ui"})}));f.position.set(0,14,-12.1),f.rotation.y=Math.PI,d.add(p,m,_,f),d.traverse(b=>{b.isMesh&&(b.castShadow=!0)}),e.add(d),i.guard=d,i.guardView=new J(new $e(1,1),new ut({color:"#ffe066",transparent:!0,opacity:.35,depthWrite:!1})),i.guardView.rotation.x=-Math.PI/2,e.add(i.guardView),i.pedestal=new st;let g=new J(new Ee(40,14,40),ei("#f1ede4"));g.position.y=7;let y=new J(new Ee(36,18,36),new Ze({color:"#cfefff",transparent:!0,opacity:.25,roughness:.05,depthWrite:!1}));y.position.y=23,i.pedestal.add(g,y),i.pedestal.traverse(b=>{b.isMesh&&(b.castShadow=!0)}),e.add(i.pedestal),i.diamond=new J(new er(6,0),new Ze({color:"#7fe3ff",emissive:"#1b6f8a",roughness:.05,metalness:.3,flatShading:!0})),i.diamond.scale.y=1.3,i.diamond.castShadow=!0,e.add(i.diamond);let v=new J(new $e(70,12),new ut({map:ot("THE GEARS DIAMOND",{w:1024,h:160,bg:"#1d2b31",fg:"#c9a227",font:"bold 80px system-ui"})}));e.add(hn(v,200,577.5,20)),i.alarm=new J(new qn(4,16,10),new Ze({color:"#552222",emissive:"#000000"})),e.add(hn(i.alarm,318,560,34)),Dt(e,t.exitPad,"#3fae49",.4,ot("EXIT",{w:256,h:256,bg:"#3fae49",fg:"#ffffff",font:"bold 80px system-ui"}));let x=new J(new $e(24,10),new ut({map:ot("EXIT \u2192",{w:256,h:112,bg:"#1f9d55",fg:"#ffffff",font:"bold 64px system-ui"})}));x.rotation.y=-Math.PI/2,e.add(hn(x,322.5,510,26));let S=[[150,140],[215,220],[230,425],[110,520],[400,520]];t.steps.forEach((b,C)=>{let L=ot(String(C+1),{w:128,h:128,bg:null,fg:"#ffffff",font:"bold 80px system-ui"}),P=new J(new tn(7,28),new ut({color:"#087c79"})),k=new J(new $e(11,11),new ut({map:L,transparent:!0}));k.position.z=.1;let G=new st;G.add(P,k),G.rotation.x=-Math.PI/2,e.add(hn(G,...S[C],1))})}function Xm(i,e){let t=e.dyn;if(!t)return;let n=t.lasersOn();for(let l of i.beams)l.visible=n;i.laserPad.material.color.set(n?"#d9443a":"#3fae49");let s=t.guardShape();i.guard.position.set(s.x,0,-s.y),i.guard.rotation.y=t.guard.dir>0?-Math.PI/2:Math.PI/2;let r=t.guardView();i.guardView.position.set(r.x,.5,-r.y),i.guardView.scale.set(r.hl*2,r.hw*2,1);let a=t.caseShape();i.pedestal.position.set(a.x,0,-a.y),t.grabbed?i.diamond.position.set(e.pose.x,22+Math.sin(e.time*4)*1,-e.pose.y):i.diamond.position.set(a.x,22,-a.y),i.diamond.rotation.y=e.time*1.5;let o=t.lockAt!=null&&Math.floor(e.time*3)%2==0;i.alarm.material.emissive.set(o?"#ff2a1a":"#000000")}var H_={drive:{build:km,update:Hm,big:!0},grandprix:{build:Gm,update:Vm,big:!0},heist:{build:Wm,update:Xm,big:!1}},jm=2e4,Fl=class{constructor(e,t){this.container=e,this.world=t,this.mode="3d";let n=new Il({antialias:!0});n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.shadowMap.enabled=!0,n.shadowMap.type=ol,e.appendChild(n.domElement),this.renderer=n;let s=new Yr;s.background=new Ae("#e9efec"),this.scene=s,this.camera=new Wt(40,1,4,6e3),this.controls=new Ul(this.camera,n.domElement),this.controls.enableDamping=!0,this.controls.maxPolarAngle=Math.PI*.47,this.controls.minDistance=80,this.controls.maxDistance=1400,s.add(new ha("#ffffff","#9aa8a3",1.6));let r=new da("#ffffff",1.6);r.position.set(-160,420,260),r.castShadow=!0,r.shadow.mapSize.set(2048,2048);let a=Math.max(t.width,t.height)*.7,o=t.center||{x:0,y:0};Object.assign(r.shadow.camera,{left:-a,right:a,top:a,bottom:-a,near:10,far:2e3}),r.position.set(o.x-160,420,-o.y+260),r.target.position.set(o.x,0,-o.y),s.add(r,r.target),this.scenery=H_[t.type]||null,this.big=!!this.scenery?.big,this.big&&(this.controls.maxDistance=2600,s.background=new Ae("#dcebf2")),this.pins=[],this.scenery?this.scenery.build(this):this.buildWorld(),this.robot=this.buildRobot(),s.add(this.robot.group),this.palletMeshes=(t.pallets||[]).map(l=>this.buildPallet(l.color)),this.buildTrail(),this.resize(),new ResizeObserver(()=>this.resize()).observe(e),this.setMode("3d")}buildWorld(){let e=this.world,t=new J(new $e(e.width+60,e.height+60),new Ze({color:"#d5dcd9",roughness:.95}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,this.scene.add(t);let n=new J(new $e(e.width,e.height),new Ze({color:"#f4f6f5",roughness:.9}));n.rotation.x=-Math.PI/2,n.position.y=.05,n.receiveShadow=!0,this.scene.add(n);let s=[];for(let o=1;o<e.columns;o++){let l=e.left+o*e.cell;s.push(l,.15,-e.bottom,l,.15,-(e.bottom+e.height))}for(let o=1;o<e.rows;o++){let l=e.bottom+o*e.cell;s.push(e.left,.15,-l,e.left+e.width,.15,-l)}let r=new Ye;r.setAttribute("position",new ye(s,3)),this.scene.add(new cs(r,new Yn({color:"#c9d3cf"}))),this.zoneMeshes={};for(let o of e.zones){let l=new J(new $e(o.maxX-o.minX,o.maxY-o.minY),new Ze({color:Tr[o.name],roughness:.8}));if(l.rotation.x=-Math.PI/2,l.position.set((o.minX+o.maxX)/2,.2,-(o.minY+o.maxY)/2),l.receiveShadow=!0,this.scene.add(l),this.zoneMeshes[o.name]=l,o.kind=="bay"){let h=o.maxX-o.minX-6,u=o.maxY-o.minY-3*2,d=[[-h/2,-u/2],[h/2,-u/2],[h/2,u/2],[-h/2,u/2],[-h/2,-u/2]].map(([m,_])=>new A(m,0,_)),p=new ls(new Ye().setFromPoints(d),new Yn({color:"#ffffff"}));p.position.set((o.minX+o.maxX)/2,.3,-(o.minY+o.maxY)/2),this.scene.add(p)}}let a=new Ze({color:"#33434a",roughness:.7});for(let o of e.walls){let l=new J(new Ee(o.maxX-o.minX,e.wallHeight,o.maxY-o.minY),a);l.position.set((o.minX+o.maxX)/2,e.wallHeight/2,-(o.minY+o.maxY)/2),l.castShadow=!0,l.receiveShadow=!0,this.scene.add(l)}}buildRobot(){let e=new st,t=Oe.wheelRadius,n=new Ze({color:"#e5a14b",roughness:.55});this.bodyMat=n;let s=new Ze({color:"#29484e",roughness:.6}),r=new Ze({color:"#fff1d6",roughness:.6}),a=Oe.track-4,o=new J(new Ee(a,9,18),n);o.position.y=t+1,o.castShadow=!0,e.add(o);let l=new J(new Ee(a-6,1.5,11),r);l.position.set(0,t+6.2,1.5),e.add(l);let c=new hs;c.moveTo(0,6),c.lineTo(5,0),c.lineTo(2,0),c.lineTo(2,-5),c.lineTo(-2,-5),c.lineTo(-2,0),c.lineTo(-5,0);let h=new J(new tr(c),new ut({color:"#087c79"}));h.rotation.x=-Math.PI/2,h.position.set(0,t+7.1,1),e.add(h);for(let _ of[-4,4]){let f=new J(new Et(2.2,2.2,3,20),r);f.rotation.x=Math.PI/2,f.position.set(_,t+2,-10),e.add(f);let g=new J(new Et(1.2,1.2,3.2,16),s);g.rotation.x=Math.PI/2,g.position.set(_,t+2,-10.1),e.add(g)}let u=new J(new Ee(4,3,3),s);u.position.set(0,2.5,-Oe.colorSensorAhead),e.add(u);let d=new J(new qn(2,16,12),s);d.position.set(0,2,7),e.add(d);let p=[];for(let _ of[-1,1]){let f=new st;f.position.set(_*Oe.track/2,t,0);let g=new J(new Et(t,t,2.6,32),s);g.rotation.z=Math.PI/2,g.castShadow=!0,f.add(g);let y=new J(new Ee(2.8,t*1.9,1.6),new Ze({color:"#e5a14b"}));f.add(y);let v=new J(new Et(2,2,2.9,16),r);v.rotation.z=Math.PI/2,f.add(v),e.add(f),p.push(f)}let m=null;if(this.world.robot?.fork){for(let y of[-9,9]){let v=new J(new Ee(2,26,2),s);v.position.set(y,13,-10.5),v.castShadow=!0,e.add(v)}let _=new J(new Ee(20,2,2),s);_.position.set(0,26,-10.5),e.add(_),m=new st;let f=new J(new Ee(20,7,1.5),n);f.position.set(0,4,-12),m.add(f);let g=Ht.tineEnd-Ht.tineStart;for(let y of[-6,6]){let v=new J(new Ee(3,1.2,g),s);v.position.set(y,.6,-(Ht.tineStart+g/2)),v.castShadow=!0,m.add(v)}e.add(m)}return{group:e,left:p[0],right:p[1],carriage:m}}buildPallet(e){let t=new st,n=Ts*2,s=new Ze({color:"#b98a55",roughness:.9}),r=new J(new Ee(n,1,n),s);r.position.y=2.5,t.add(r);for(let o of[-n/2+1.5,0,n/2-1.5]){let l=new J(new Ee(3,2,n),s);l.position.set(o,1,0),t.add(l)}let a=new J(new Ee(n-3,11,n-3),new Ze({color:Tr[e],roughness:.6}));return a.position.y=8.5,a.castShadow=!0,t.add(a),t.traverse(o=>{o.isMesh&&(o.castShadow=!0)}),this.scene.add(t),t}buildTrail(){let e=new Ye;e.setAttribute("position",new Xt(new Float32Array(jm*3),3)),e.setDrawRange(0,0),this.trail=new ls(e,new Yn({color:"#087c79"})),this.trail.frustumCulled=!1,this.scene.add(this.trail),this.trailCount=0}update(e,t=performance.now()){let{pose:n,wheels:s}=e;this.scenery?.update(this,e);let r=this.robot.group,a=e.elev||0;if(r.position.set(n.x,a,-n.y),r.rotation.order="YXZ",r.rotation.y=-n.heading,r.rotation.x=0,this.world.surfaceAt&&a>.01){let c=Math.sin(n.heading)*10,h=Math.cos(n.heading)*10,u=this.world.surfaceAt(n.x+c,n.y+h,a).elev,d=this.world.surfaceAt(n.x-c,n.y-h,a).elev;r.rotation.x=Math.atan2(u-d,20)}this.robot.left.rotation.x=-s.left*Math.PI/180,this.robot.right.rotation.x=-s.right*Math.PI/180,this.robot.carriage&&e.fork&&(this.robot.carriage.position.y=e.fork.height),e.pallets.forEach((c,h)=>{let u=this.palletMeshes[h];u&&(u.position.set(c.x,c.carried?e.fork.height+.2:0,-c.y),u.rotation.y=-c.heading)}),e.trail.length<this.trailCount&&(this.trailCount=0);let o=this.trail.geometry.attributes.position;for(;this.trailCount<e.trail.length&&this.trailCount<jm;){let c=e.trail[this.trailCount];o.setXYZ(this.trailCount,c.x,this.scenery?(c.z||0)+2:.4,-c.y),this.trailCount++}o.needsUpdate=!0,this.trail.geometry.setDrawRange(0,this.trailCount);let l=e.lastBump&&e.time-e.lastBump.time<.6;if(this.bodyMat.emissive.set(l?"#c0392b":"#000000"),this.lastPose={...n},this.mode=="follow"){let c=new A(n.x,8+a,-n.y);this.followTarget&&this.camera.position.add(c.clone().sub(this.followTarget)),this.followTarget=c,this.controls.target.copy(c)}this.controls.update(),this.renderer.render(this.scene,this.camera)}setGhost(e){!!this.ghost!=e&&(this.ghost=e,this.robot.group.traverse(t=>{t.isMesh&&(t.userData.realMat||=t.material,t.userData.ghostMat||=Object.assign(t.userData.realMat.clone(),{transparent:!0,opacity:.4,depthWrite:!1}),t.material=e?t.userData.ghostMat:t.userData.realMat)}),this.trail.material.color.set(e?"#7c8bd6":"#087c79"))}addPin(e,t,n,s=0){let r=new st,a=new Ze({color:n?"#d92d20":"#f39c12",emissive:n?"#5a0f0a":"#5a3a05"}),o=new J(new Oi(4,14,16),a);o.rotation.x=Math.PI,o.position.y=7;let l=new J(new qn(6,16,12),a);l.position.y=18,r.add(o,l),r.position.set(e,s,-t),this.scene.add(r),this.pins.push(r)}trimPins(e){for(;this.pins.length>e;)this.scene.remove(this.pins.pop())}clearPins(){for(let e of this.pins)this.scene.remove(e);this.pins=[]}robotOnScreen(e){let t=new A(e.pose.x,30+(e.elev||0),-e.pose.y).project(this.camera),{clientWidth:n,clientHeight:s}=this.container;return{x:(t.x+1)/2*n,y:(1-t.y)/2*s,visible:t.z<1}}setMode(e){if(this.mode=e,this.controls.enabled=!0,e=="follow"){let l=this.lastPose||{...this.world.start,heading:(this.world.start.heading||0)*Math.PI/180},[c,h]=this.big?[230,170]:[150,125],u=new A(l.x,8,-l.y);this.camera.position.set(u.x-Math.sin(l.heading)*c,h,u.z+Math.cos(l.heading)*c),this.controls.target.copy(u),this.followTarget=u,this.controls.update();return}let t=Math.max(this.world.width,this.world.height)*(this.world.viewFit??(this.big?.92:1.3)),n=cr.degToRad(this.camera.fov/2),s=Math.atan(Math.tan(n)*this.camera.aspect),r=t/2/Math.tan(Math.min(n,s)),a=this.world.center||{x:0,y:0},o=new A(a.x,0,-a.y-t*.02);if(e=="top")this.camera.position.set(o.x,r*1.08,o.z+.01);else{let l=cr.degToRad(58),c=r*1.12;this.camera.position.set(o.x,Math.sin(l)*c,o.z+Math.cos(l)*c)}this.controls.target.copy(o),this.controls.update()}resize(){let{clientWidth:e,clientHeight:t}=this.container;!e||!t||(this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.mode!="follow"&&this.setMode(this.mode))}};var Bl=[{id:"maze",number:1,title:"Maze Run",summary:"Green \u2192 Yellow \u2192 Red \u2192 Blue. Say each colour.",world:{type:"maze",rows:8,columns:8,cell:40,seed:"MAZE"},goal:{type:"checkpoints",order:["Yellow","Red","Blue"],say:!0},brief:['Start on <b class="c-green">Green</b>. Drive to <b class="c-yellow">Yellow</b>, then <b class="c-red">Red</b>, then <b class="c-blue">Blue</b>.','At each colour, check it with the colour sensor and say it: <span class="blk blk-looks">say <span class="blk blk-sensors">color sensor color name</span></span>','Finish by stopping on <b class="c-blue">Blue</b>.'],tips:["1 square = 40 cm = 1 wheel rotation","Spin 90\xB0 = half a wheel rotation"]},{id:"warehouse",number:2,title:"Warehouse Forklift",summary:"Lift each pallet. Drop it on its colour.",world:{type:"warehouse",rows:8,columns:9,cell:40,start:{r:0,c:4},pallets:[{color:"Yellow",r:3,c:4},{color:"Red",r:2,c:2},{color:"Blue",r:4,c:6}],bays:[{color:"Blue",r:7,c:1},{color:"Yellow",r:7,c:4},{color:"Red",r:7,c:7}]},goal:{type:"deliver",colors:["Red","Yellow","Blue"],safetySound:!0},brief:['Pick up a pallet: <span class="blk blk-forklift">lower fork down \u2193</span> \u2192 drive 1 square under it \u2192 <span class="blk blk-forklift">lift fork up \u2191</span>','Safety first: <span class="blk blk-forklift">play safety sound \u{1F50A}</span> right before <b>every</b> lift and lower.',"Carry it to the bay of the <b>same colour</b> on the top wall.","Lower the fork to drop it, then back out.",'Deliver all 3 pallets: <b class="c-red">Red</b>, <b class="c-yellow">Yellow</b>, <b class="c-blue">Blue</b>.'],tips:["1 square = 40 cm = 1 wheel rotation","A pallet you carry sits 1 square in front"]},{id:"driving",number:3,title:"Driving Test",summary:"Lights, a roundabout, a school zone, a flyover and a car park. Pass to get your licence.",world:{type:"drive"},goal:{type:"exam"},tips:["1 wheel rotation = 40 cm","Spin 90\xB0 = each wheel 20 cm"],scenarios:[11,22,33],hints:{straight:["How far is it to the middle of the corner?","Same speed on both wheels = straight.","Use \u201Cmove tank \u2026 for \u2026 cm\u201D."],turn1:["To spin left on the spot, which wheel goes forward?","Spinning 90\xB0 = each wheel goes 20 cm.","Stop in the middle of the lane, then turn."],lights:["What colour does the sensor see on the road before the line?","What should happen when it\u2019s red? When it\u2019s green?","Look in Control for \u201CWait until\u201D."],turn2:["Can you reuse what you did at the first corner?","Measure from the stop line to the middle of the corner."],roundabout:["Go around the island on its left side. Don\u2019t drive over it.","Try: turn a little, drive, turn back, drive\u2026","Watch the ghost car with \u201CShow me\u201D."],school:["What colour is the school zone?","How fast is 30%?","Slow down when you see yellow. Speed up when it\u2019s gone."],stop:["What colour is the stop pad?","How long must you stop for?","After the stop, which way do you turn?"],follow:["Which sensor tells you how close the car in front is?","What should you do if it\u2019s closer than 30 cm?","Keep checking in a loop until you see the blue RAMP sign."],flyover:["Where does the loop start? Drive to it first.","Left wheel a bit slower than the right = a gentle left curve. Try left 40, right 50.","How far for one full circle? Try different cm until you come back facing the same way."],merge:["How far down the ramp before you turn?","A 90\xB0 left curve: try left 30, right 50.","Finish in the left lane of the main road."],park:["The empty bay is behind the middle row. Drive to the end, turn, and come back along the next lane.","Count the bays: each one is 50 cm wide.","Face the bay, drive in slowly, and stop when the wall is about 10 cm away."]}},{id:"grandprix",number:4,title:"Grand Prix",summary:"Lights out, three laps, a hairpin and a chicane, then the pit lane. Race the ghost for gold.",world:{type:"grandprix"},goal:{type:"challenge"},tankOnly:!0,tips:["Full speed: 100% = 40 cm/s","Curve: left 75 + right 100 for 160 cm = a 90\xB0 left bend"],scenarios:[7,14,36],result:{passEyebrow:"Robot Lab Grand Prix",passTitle:"Chequered flag!",failTitle:"Did not finish",plate:"\u{1F3C1}",passShort:"FINISHED",demoAll:"Show the whole race",clean:"A clean race. No penalties at all.",detail:i=>`Race time ${i.raceTime} s${i.penalty?` + ${i.penalty} s penalties = <b>${i.total} s</b>`:""} \xB7 laps ${i.lapTimes.join(" / ")} s`},hints:{lights:["What colour is the grid box under the robot now? What colour will it turn?","You can\u2019t know how long the lights stay on. A fixed sleep will jump the start sometimes.","Use \u201CWait until color sensor sees Green\u201D."],turn1:["How long is the main straight? Use \u201CShow me\u201D and watch the ghost.","Turn 1 is a smooth left curve: left wheel slower than the right.","Try: left 75, right 100, for 160 cm.","Wheels over the white line = track limits (+2 s). Off the track = race over."],hairpin:["A hairpin turns you all the way round: 180\xB0.","Tighter bend = bigger gap between the wheel speeds. Try left 60, right 100.","For 180\xB0 at 60 / 100, the faster wheel rolls 200 cm."],chicane:["Turn 3 is a right bend: now the LEFT wheel is faster.","The chicane is four 45\xB0 bends: right, left, left, right, with short straights between.","At 60 / 100, a 45\xB0 bend is 50 cm."],lap1:["Turn 4 is a big, wide bend. A spin turn on the spot will put you off the track.","Wider bend = smaller gap between the wheels. Try left 80, right 100.","Turn 5 is tight again (60 / 100). You should end up back where you started."],laps:["Every lap is exactly the same. Copying your blocks works, but there\u2019s a better way.","Look in Loops for \u201Crepeat 4 times\u201D. How many laps are there?","Move your lap-1 blocks inside the loop."],pit:["After the last lap, keep going past the line. The pit lane branches off to the right.","Pit lane speed limit: 30%. Slow down before the yellow.","Wait until the colour sensor sees Blue, then stop and sleep for 3 seconds."]}},{id:"heist",number:5,title:"Museum Heist",summary:"The museum hired you to test its security. Lasers, pressure plates and a guard robot stand between you and the diamond.",world:{type:"heist"},goal:{type:"challenge"},tips:["1 floor tile = 40 cm = 1 wheel rotation","Sneak: 50% speed or less"],scenarios:[4,13,21],result:{passEyebrow:"Security test report",passTitle:"Diamond recovered",passShort:"ESCAPED",failTitle:"Alarm raised",plate:"\u{1F48E}",demoAll:"Show the whole heist",clean:"Silent as a shadow. Not a single warning.",detail:(i,e)=>`Out in ${e.finishedAt.toFixed(1)} s \xB7 ${"\u2605".repeat(i.stars)}${"\u2606".repeat(3-i.stars)} security rating`},hints:{laser:["What colour is the pad in front of the lasers when they are on? When they are off?","If you go when it\u2019s already green, the green might run out while you\u2019re in the beam.","Wait until it\u2019s red, THEN wait until it\u2019s green. Now you have the whole gap."],plates:["Which tiles are safe? Plan the path before you code it.","Each tile is 40 cm. From the pad, how far is it to the middle of the second row?","The middle of the robot must stay on white tiles, so turn on the spot in the middle of a tile."],guard:["Which sensor can see the guard when it walks past the doorway?","When the guard is in front of you, the distance sensor reads something small. When it has gone, the distance gets big again.","Wait until distance < 100, then wait until distance > 100. Then go!"],diamond:["The glass case is a different distance away every night. Can you use a sensor instead of cm?","Which sensor tells you when the front of the robot touches something?","Drive slowly, wait until the touch sensor is pressed, stop, and sleep 1 second."],escape:["Which way is the side door from where you stopped?","The corners of the robot swing out when it spins. Back away from the case a little first.","What colour is the EXIT? Drive until the colour sensor sees it, then stop."]}}];function qm(i){return Bl.find(e=>e.id==i)||Bl[0]}var vu=i=>structuredClone(Object.fromEntries(Object.entries(i).filter(([,e])=>typeof e!="function")));function ba(i,e,t={}){return({deliver:V_,exam:W_,challenge:rd}[i.goal.type]||z_)(i,e,t)}function z_(i,e,t){let n=i.goal.order,s=!!i.goal.say,r=h=>e.zones.find(u=>u.name==h),a=n.map(h=>G_(e,r(h))),o=n.map((h,u)=>{let d=u==0?r("Green"):r(n[u-1]);return a[u][d.r][d.c]}),l=()=>n.map(()=>!1);return{reached:l(),said:l(),done:0,best:o.slice(),finished:!1,finishedAt:null,reset(){Object.assign(this,{reached:l(),said:l(),done:0,best:o.slice(),finished:!1,finishedAt:null}),t.onChange?.(this)},advance(){let h=!1;for(;this.done<n.length&&this.reached[this.done]&&(this.said[this.done]||!s);)this.done++,h=!0;return h},update(h){if(this.finished)return;let u=this.done,d=e.zoneAt(h.pose.x,h.pose.y);if(u<n.length){let{r:p,c:m}=e.cellAt(h.pose.x,h.pose.y),_=a[u][p]?.[m];_!=null&&_<this.best[u]&&(this.best[u]=_),!this.reached[u]&&d==n[u]&&(this.reached[u]=!0,this.best[u]=0,this.advance(),t.onChange?.(this))}else!h.motion&&d==n[n.length-1]&&(this.finished=!0,this.finishedAt=h.time,t.onChange?.(this),t.onFinish?.(this))},say(h,u){let d=this.done;this.finished||d>=n.length||String(h).trim().toLowerCase()==n[d].toLowerCase()&&u.colorName()==n[d]&&(this.said[d]=!0,this.advance(),t.onChange?.(this))},chips(){return[{color:"Green",label:"Start",done:!0},...n.map((h,u)=>({color:h,label:h,done:u<this.done,parts:s?[this.reached[u],this.said[u]]:null})),{color:n[n.length-1],label:"Stop",done:this.finished,stop:!0}]},snapshot(){return vu(this)},restore(h){Object.assign(this,structuredClone(h)),t.onChange?.(this)},legProgress(){return n.map((h,u)=>(o[u]-this.best[u])/o[u])}}}function G_(i,e){let{rows:t,columns:n,colWalls:s,rowWalls:r}=i.maze,a=Array.from({length:t},()=>new Array(n).fill(null));a[e.r][e.c]=0;let o=[[e.r,e.c]],l=(c,h,u,d)=>u==1?c<t-1&&!r[c][h]:u==-1?c>0&&!r[c-1][h]:d==1?h<n-1&&!s[c][h]:h>0&&!s[c][h-1];for(;o.length;){let[c,h]=o.shift();for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1]])l(c,h,u,d)&&a[c+u][h+d]==null&&(a[c+u][h+d]=a[c][h]+1,o.push([c+u,h+d]))}return a}function V_(i,e,t){let n=i.goal.colors,s=!!i.goal.safetySound;return{delivered:[],finished:!1,forkMoves:0,warned:0,missed:[],soundReady:!1,reset(){Object.assign(this,{delivered:[],finished:!1,finishedAt:null,forkMoves:0,warned:0,missed:[],soundReady:!1}),t.onChange?.(this)},snapshot(){return vu(this)},restore(r){Object.assign(this,structuredClone(r)),t.onChange?.(this)},sound(){this.soundReady=!0},fork(r,a){this.forkMoves++,this.soundReady?this.warned++:(this.missed.push({dir:r,time:Math.round(a.time*10)/10}),t.onMissedSound?.(r)),this.soundReady=!1,t.onChange?.(this)},update(r){let a=r.pallets.filter(o=>!o.carried&&e.zoneAt(o.x,o.y)==o.color).map(o=>o.color);a.join()!=this.delivered.join()&&(this.delivered=a,t.onChange?.(this)),!this.finished&&n.every(o=>a.includes(o))&&!(s&&this.missed.length)&&(this.finished=!0,this.finishedAt=r.time,t.onChange?.(this),t.onFinish?.(this))},chips(){let r=n.map(a=>({color:a,label:a,done:this.delivered.includes(a),pallet:!0}));return s&&r.push(this.missed.length?{color:"Red",label:`Safety sound missed \xD7${this.missed.length}`,done:!1,bad:!0}:{color:"Yellow",label:`Safety sounds ${this.warned}/${this.forkMoves}`,done:this.forkMoves>0,sound:!0}),r}}}var xu=3;function W_(i,e,t){let n=e.steps,s=(l,c,h)=>l>=h.minX&&l<=h.maxX&&c>=h.minY&&c<=h.maxY,r,a=()=>({prevFront:null,touching:!1,lastLineAt:-9,offRoad:!1,still:0,maxStill:0,fastFor:0,schoolFast:!1,lastTail:-9,bumps:0,parked:0,lastTime:0}),o={stepIndex:0,stepTimes:[],faults:[],finished:!1,passed:!1,finishedAt:null,reset(){Object.assign(this,{stepIndex:0,stepTimes:[],faults:[],finished:!1,passed:!1,finishedAt:null}),r=a(),t.onChange?.(this)},snapshot(){return{data:vu(this),mem:structuredClone(r)}},restore(l){Object.assign(this,structuredClone(l.data)),r=structuredClone(l.mem),t.onChange?.(this)},counts(){let l=this.faults.filter(c=>c.critical).length;return{critical:l,minor:this.faults.length-l}},update(l){let c=l.time-r.lastTime;r.lastTime=l.time;let h=l.pose,{f:u}=Qt(h.heading),d={x:h.x+u.x*Oe.halfLength,y:h.y+u.y*Oe.halfLength},p={x:h.x+u.x*Oe.colorSensorAhead,y:h.y+u.y*Oe.colorSensorAhead},m=l.motion,_=!!m&&(m.left!=0||m.right!=0),f=m?Math.max(Math.abs(m.left),Math.abs(m.right))/Oe.maxWheelSpeed*100:0,g=(P,k,G)=>{let O={type:P,critical:k,text:G,time:Math.round(l.time*10)/10,x:Math.round(h.x),y:Math.round(h.y),z:Math.round(l.elev||0),step:n[Math.min(this.stepIndex,n.length-1)].id};this.faults.push(O),t.onFault?.(O),t.onChange?.(this)};l.bumps>r.bumps&&(r.bumps=l.bumps,g("crash",!0,"Crashed"));let y=l.level?!l.level.ok:!e.onRoad(h.x,h.y);y&&!r.offRoad&&g("offroad",!0,"Drove off the road"),r.offRoad=y;let v={...h,hw:Oe.halfWidth,hl:Oe.halfLength},x=l.elev||0,S=e.lineShapes.some(P=>Math.abs((P.z||0)-x)<=8&&P.minX<=h.x+20&&P.maxX>=h.x-20&&P.minY<=h.y+20&&P.maxY>=h.y-20&&wn(v,P));if(S&&!r.touching&&l.time-r.lastLineAt>1&&(r.lastLineAt=l.time,g("line",!1,"Touched a line")),r.touching=S,r.prevFront){r.prevFront.y<rc&&d.y>=rc&&d.x>400&&d.x<450&&l.dyn?.light(l.dyn.time).color=="Red"&&g("redlight",!0,"Ran a red light");let k=d.x>Es&&d.x<=Es+60&&h.y>245&&h.y<305;r.still=k&&!_?r.still+c:0,r.maxStill=Math.max(r.maxStill,r.still),r.prevFront.x>Es&&d.x<=Es&&d.y>250&&d.y<300&&(r.maxStill<1.9&&g("stopsign",!0,"Didn\u2019t stop for 2 s at the stop sign"),r.maxStill=0)}r.prevFront=d,e.inSchool(p.x,p.y)?(r.fastFor=f>id+.5?r.fastFor+c:0,r.fastFor>.15&&!r.schoolFast&&(r.schoolFast=!0,g("school",!1,"Too fast in the school zone"))):(r.schoolFast=!1,r.fastFor=0);let b=l.dyn?.obstacles()[0];if(b){let P=oc(d.x,d.y,u.x,u.y,b);P!=null&&P<12&&l.time-r.lastTail>4&&(r.lastTail=l.time,g("tailgate",!1,"Too close to the car in front"))}let C=n[this.stepIndex];if(!C||this.finished)return;let L=!1;if(C.zone)L=s(h.x,h.y,C.zone)&&(C.minElev==null||(l.elev||0)>=C.minElev);else if(C.park){let{r:P}=Qt(h.heading),k=[[1,1],[1,-1],[-1,1],[-1,-1]].map(([H,X])=>({x:h.x+u.x*Oe.halfLength*H+P.x*Oe.halfWidth*X,y:h.y+u.y*Oe.halfLength*H+P.y*Oe.halfWidth*X})),G=k.every(H=>s(H.x,H.y,C.park.bay)),O=C.park.wallX!=null?C.park.wallX-Math.max(...k.map(H=>H.x)):C.park.wallY-Math.max(...k.map(H=>H.y)),Y=!_&&G&&O>=4&&O<=16;r.parked=Y?r.parked+c:0,L=r.parked>=1}if(L)if(this.stepTimes.push(Math.round(l.time*10)/10),this.stepIndex++,this.stepIndex==n.length){let{critical:P,minor:k}=this.counts();this.finished=!0,this.finishedAt=l.time,this.passed=P==0&&k<=xu,t.onChange?.(this),t.onFinish?.(this)}else t.onChange?.(this)},chips(){return n.map((l,c)=>({color:c<this.stepIndex?"Green":"White",label:l.title,done:c<this.stepIndex}))}};return r=a(),o}var Ot={read(i,e){try{return JSON.parse(localStorage.getItem("robotlab:"+i))??e}catch{return e}},write(i,e){try{localStorage.setItem("robotlab:"+i,JSON.stringify(e))}catch{}}},Ym={bronze:1,silver:2,gold:3},Sa={isDone:i=>!!Ot.read("done",{})[i],medal:i=>Ot.read("medals",{})[i]||null,saveMedal(i,e){if(!e)return!1;let t=Ot.read("medals",{});return(Ym[t[i]]||0)>=Ym[e]?!1:(t[i]=e,Ot.write("medals",t),!0)},markDone(i){let e=Ot.read("done",{});e[i]=Date.now(),Ot.write("done",e)}};var $m=window.Blockly,Km="robotlab-v1",Mu="===== DATA (JSON) =====",Zm=600;function bu(i,e,t){let n=r=>Math.round(r*10)/10,s={complete:t.finished,completedAtSeconds:t.finished?n(t.finishedAt):null,bumps:e.bumps,programEndSeconds:n(e.time)};if(i.goal.type=="exam"||i.goal.type=="challenge"){let{critical:r,minor:a}=t.counts();return{...s,seed:e.seed,pass:t.passed,stepsDone:t.stepIndex,steps:e.world.steps.map((o,l)=>({id:o.id,title:o.title,done:l<t.stepIndex,atSeconds:t.stepTimes[l]??null})),critical:r,minor:a,faults:t.faults,...t.result?{extra:t.result()}:{}}}if(i.goal.type=="checkpoints"){let r=t.legProgress();return{...s,checkpoints:i.goal.order.map((a,o)=>({name:a,reached:!!t.reached[o],said:!!t.said?.[o],percentOfWay:Math.round(r[o]*100)})),stoppedOnLast:t.finished}}return{...s,pallets:e.pallets.map(r=>({color:r.color,delivered:t.delivered.includes(r.color),lifted:r.everLifted})),safety:{forkMoves:t.forkMoves,warnedFirst:t.warned,missed:t.missed}}}function Jm(i){return i.steps?`${i.pass?"PASS":"FAIL"} \xB7 ${i.stepsDone}/${i.steps.length} steps \xB7 ${i.critical} critical \xB7 ${i.minor} minor`+(i.extra?.total!=null?` \xB7 ${i.extra.total} s${i.pass&&i.extra.medal?" "+i.extra.medal:""}`:"")+(i.extra?.stars!=null&&i.pass?` \xB7 ${i.extra.stars}\u2605`:""):i.checkpoints?i.checkpoints.map(e=>`${e.name} ${e.reached?"\u2713":"\u2717"}${e.said?" said":""}`).join(" ")+(i.stoppedOnLast?" \xB7 stopped":""):i.pallets?i.pallets.map(e=>`${e.color} ${e.delivered?"\u2713":e.lifted?"\u2191":"\u2717"}`).join(" "):""}async function X_(i,e){let t=new $m.Workspace;try{$m.serialization.workspaces.load(e,t);let n=Ki(t),s={features:La(t),programText:qu(t),javascript:n,result:null};if(!n)return s;let r=i.scenarios||[1],a=[];for(let o of r)a.push(await j_(i,n,o));return s.result=r.length==1?a[0]:{scenarios:a,passedScenarios:a.filter(o=>o.pass).length,complete:a.some(o=>o.complete)},s}finally{t.dispose()}}async function j_(i,e,t){let n=za(i.world),s=new Qi(n,t),r=ba(i,n),a=[],o=0,l=new ts(s,{onSay:h=>{a.length<100&&a.push(h),r.say?.(h,s)},onTone:()=>{o++,r.sound?.()},onFork:h=>r.fork?.(h,s)}),c=await Ad(s,l,e,{maxSeconds:Zm,afterStep:()=>r.update(s),watchAfter:i.goal.type=="exam"||i.goal.type=="challenge"?Va:0});return r.update(s),{...bu(i,s,r),programEndSeconds:Math.round(c.endedAt*10)/10,ended:c.timedOut?`still running after ${Zm} s (stopped)`:c.ok?"program finished":"error: "+(c.error?.message||c.error),said:a,tonesPlayed:o}}function Y_(i,e){let t=[`  ${e}: ${i.pass?"PASS":"FAIL"} \xB7 ${i.stepsDone}/${i.steps.length} steps \xB7 ${i.critical} critical \xB7 ${i.minor} minor \xB7 ${i.complete?`finished at ${i.completedAtSeconds} s`:"not finished"} \xB7 ${i.ended}`],n=i.extra||{};n.raceTime!=null&&t.push(`      Race time ${n.raceTime} s${n.penalty?` + ${n.penalty} s penalties = ${n.total} s`:""} \xB7 laps ${n.lapTimes.join(" / ")} s${i.pass&&n.medal?` \xB7 ${n.medal.toUpperCase()} medal`:""}`),n.stars!=null&&t.push(`      ${n.summary}`);for(let s of i.faults)t.push(`      ${String(s.time).padStart(6)} s  ${s.critical?"CRITICAL":"minor   "}  ${s.text}  (step: ${s.step}, x ${s.x}, y ${s.y})`);return t}async function Su({type:i,name:e,mission:t,workspace:n,stats:s}){let r=await X_(t,n),a=new Date,o={format:Km,type:i,name:e||"",mission:{id:t.id,number:t.number,title:t.title},savedAt:a.toISOString(),localTime:a.toLocaleString("en-AU"),result:r.result,features:r.features,stats:{runs:s.runs,minutesOnMission:Math.round(s.seconds/60),firstOpened:s.firstOpened,hints:s.hints||{},demos:s.demos||0},history:s.history,programText:r.programText,javascript:r.javascript,workspace:n};o.check=q_(JSON.stringify(o));let l=r.result,c=r.features,h=d=>d?"yes":"no",u=[`ROBOT LAB \xB7 ${i=="submission"?"SUBMISSION":"EXPORTED CODE"}`,"",...i=="submission"?[`Name:      ${o.name}`]:[],`Mission:   ${t.number} \xB7 ${t.title}`,`Saved:     ${o.localTime}`,"",l?.scenarios?`RESULT (code re-run from the start in ${l.scenarios.length} ${t.world.type=="drive"?"traffic ":""}scenarios)`:"RESULT (code re-run from the start)"];if(!l)u.push('  No "When Started" block, so nothing ran.');else if(l.scenarios){l.scenarios.forEach((p,m)=>u.push(...Y_(p,`Scenario ${m+1} (seed ${p.seed})`))),u.push(`  Passed ${l.passedScenarios} of ${l.scenarios.length} scenarios`);let d=l.scenarios[0].steps;u.push("","STEPS (scenario 1)",...d.map((p,m)=>`  ${String(m+1).padStart(2)}. ${p.title.padEnd(16)} ${p.done?`done at ${p.atSeconds} s`:"not done"}`))}else l.checkpoints&&(l.checkpoints.forEach(d=>u.push(`  ${d.name.padEnd(14)} ${d.reached?"reached":`not reached \xB7 ${d.percentOfWay}% of the way`} \xB7 ${d.said?"said the colour":"did not say the colour"}`)),u.push(`  ${"Stopped on "+l.checkpoints[l.checkpoints.length-1].name} ${l.stoppedOnLast?"yes":"no"}`)),l.pallets&&(l.pallets.forEach(d=>u.push(`  ${(d.color+" pallet").padEnd(14)} ${d.delivered?"delivered":d.lifted?"lifted, not delivered":"not lifted"}`)),u.push(`  ${"Safety sound".padEnd(14)} before ${l.safety.warnedFirst} of ${l.safety.forkMoves} fork moves`+(l.safety.missed.length?` \xB7 missed at ${l.safety.missed.map(d=>`${d.time} s (${d.dir})`).join(", ")}`:""))),u.push(`  ${"Complete".padEnd(14)} ${l.complete?`yes, after ${l.completedAtSeconds} s`:"no"}`,`  ${"Bumps".padEnd(14)} ${l.bumps}`,`  ${"Program ran".padEnd(14)} ${l.programEndSeconds} s`,`  ${"Ended".padEnd(14)} ${l.ended}`);return u.push("","CODE",`  Blocks ${c.statements} \xB7 Loops ${h(c.loops)} \xB7 Sensors/if ${h(c.sensing)} \xB7 Say ${h(c.say)} \xB7 Says sensor colour ${h(c.sayColour)} \xB7 Sound ${h(c.sound)}`,"","EFFORT",`  Runs ${s.runs} \xB7 About ${o.stats.minutesOnMission} min on this mission`,...t.goal.type=="exam"||t.goal.type=="challenge"?[`  Hints opened: ${Object.entries(o.stats.hints).map(([d,p])=>`${d} \xD7${p}`).join(", ")||"none"} \xB7 Demos watched: ${o.stats.demos}`]:[],"","PROGRAM",...r.programText.split(`
`).map(d=>"  "+d),"","RUN HISTORY",...s.history.length?s.history.map((d,p)=>`  #${p+1}  ${new Date(d.at).toLocaleString("en-AU")}  ${d.blocks} blocks  ${d.result}  bumps ${d.bumps}`):["  (no runs yet)"],"",Mu,JSON.stringify(o,null,1),""),{text:u.join(`
`),data:o}}function Qm(i){i=i.replace(/^﻿/,"");let e=i.trim();if(!e.startsWith("{")){let n=i.indexOf(Mu);if(n<0)throw new Error("Not a Robot Lab file");e=i.slice(n+Mu.length).trim()}let t=JSON.parse(e);if(t.format!=Km||!t.workspace)throw new Error("Not a Robot Lab file");return t}function wu(i,e){let t=URL.createObjectURL(new Blob([e],{type:"text/plain;charset=utf-8"})),n=Object.assign(document.createElement("a"),{href:t,download:i});document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(t),5e3)}var ef=i=>i.replace(/[\\/:*?"<>|]+/g,"").replace(/\s+/g," ").trim();function q_(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0).toString(16).padStart(8,"0")}var oe=i=>document.getElementById(i),pn=window.Blockly,je=qm(new URLSearchParams(location.search).get("m")),Xi=je.goal.type=="exam"||je.goal.type=="challenge",lf=je.goal.type=="challenge";document.title=`${je.title} \xB7 Robot Lab`;oe("mission-number").textContent=`Mission ${je.number}`;oe("mission-title").textContent=je.title;document.body.classList.toggle("exam-mode",Xi);var $_=pn.Theme.defineTheme("lab",{base:pn.Themes.Classic,startHats:!0}),rt=pn.inject("blockly",{toolbox:Yu(je),theme:$_,media:"vendor/blockly/media/",zoom:{controls:!0,startScale:.9},move:{wheel:!0},trashcan:!0,grid:{spacing:24,length:2,colour:"#dfe7e3",snap:!0}});rt.addChangeListener(pn.Events.disableOrphans);var Au=i=>`code:${i}`,Ru=i=>`stats:${i}`,cf=()=>Ot.write(Au(je.id),pn.serialization.workspaces.save(rt));function hf(i){try{pn.serialization.workspaces.load(i||Ot.read(Au(je.id),null)||Jl,rt)}catch{pn.serialization.workspaces.load(Jl,rt)}}hf();rt.addChangeListener(i=>{i.isUiEvent||cf()});var uf=i=>({runs:0,seconds:0,firstOpened:new Date().toISOString(),history:[],hints:{},demos:0,...Ot.read(Ru(i),{})}),dn=uf(je.id),_r=()=>Ot.write(Ru(je.id),dn);_r();setInterval(()=>{document.visibilityState=="visible"&&(dn.seconds+=10,_r())},1e4);function Z_(i,e={}){let n=[...new Map([...e.history||[],...i.history].map(r=>[r.at,r])).values()].sort((r,a)=>r.at.localeCompare(a.at)).slice(-300),s={...i.hints};for(let[r,a]of Object.entries(e.hints||{}))s[r]=Math.max(s[r]||0,a);return{runs:Math.max(i.runs,e.runs||0,n.length),seconds:Math.max(i.seconds,(e.minutesOnMission||0)*60),firstOpened:[i.firstOpened,e.firstOpened].filter(Boolean).sort()[0],history:n,hints:s,demos:Math.max(i.demos||0,e.demos||0)}}var df=()=>1+Math.floor(Math.random()*1e6),Ft=za(je.world),ht=new Qi(Ft,df()),ni=new Fl(oe("view"),Ft);document.querySelectorAll(".fork-only").forEach(i=>{i.hidden=!ht.fork});var Re=ba(je,Ft,{onChange:Cu,onMissedSound:i=>ti(`Safety sound first! Play it before the fork goes ${i}.`,"warn"),onFault:i=>{ni.addPin(i.x,i.y,i.critical,i.z||0),i.critical?_f(i):ti(`Minor: ${i.text}`,"warn")},onFinish:()=>{Xi?ey():(Sa.markDone(je.id),oe("win-detail").textContent=`${ht.time.toFixed(1)} s \xB7 ${ht.bumps} bump${ht.bumps==1?"":"s"}`,setTimeout(()=>{oe("win").hidden=!1},400))}}),kl=null,Ke=null,Un=new ts(ht,{onHighlight:i=>{if(!i){rt.highlightBlock(Nn?.blockId||null);return}rt.highlightBlock(i),Hl=i;let e=Ia(rt.getBlockById(i));e&&(e.id==i&&Ea.set(i,J_()),mf=e.id)},onSay:i=>{Du(i),Re.say?.(i,ht)},onTone:(i,e)=>{oy(i,e),Re.sound?.()},onFork:i=>Re.fork?.(i,ht),onEnd:i=>{Gl(!1),Re.update(ht),i.endedAt=ht.time,Xi&&i.ok&&!i.stopped&&!Re.finished?un={left:Va,result:i}:Ta(i)}}),un=null;function Ta(i,e=!1){if(un=null,kl){let t=bu(je,ht,Re);dn.history.push({...kl,result:Jm(t),complete:t.complete,bumps:ht.bumps,seconds:Math.round(i.endedAt*10)/10,stopped:!!i.stopped}),dn.history=dn.history.slice(-300),_r(),kl=null}e||(i.ok?Xi&&!Re.finished&&!i.stopped&&ti(`${lf?"Not finished":"Test not finished"}: ${Re.stepIndex} of ${Ft.steps.length} steps done`):(console.error(i.error),ti("Something went wrong in the program","bad")))}var gr=Ot.read("briefOpen",!0);function Cu(){if(Xi)return Pu();let i=Re.chips().map(t=>{let n=Tr[t.color]||"#8a9a95",s=t.parts?`<span class="pips" title="Got there \xB7 Said it">${t.parts.map(a=>`<i class="${a?"on":""}"></i>`).join("")}</span>`:"",r=t.stop?"\u25A0":t.sound?"\u{1F50A}":"";return`<span class="chip ${t.done?"done":""} ${t.bad?"bad":""}"><span class="dot ${t.pallet?"crate":""}" style="background:${n}">${t.done?"":r}</span>${t.label}${s}</span>`}),e=je.goal.type=="checkpoints"?'<span class="arrow">\u2192</span>':" ";oe("goal").innerHTML=`
    <div class="brief-head">
      <div><span class="eyebrow">Mission ${je.number} \xB7 brief</span><strong>${je.title}</strong></div>
      <button class="btn small" data-brief aria-expanded="${gr}">${gr?"Hide \u25B4":"Brief \u25BE"}</button>
    </div>
    ${gr?`<ol class="brief-steps">${je.brief.map(t=>`<li>${t}</li>`).join("")}</ol>`:""}
    <div class="brief-chips">${i.join(e)}</div>
    <span class="tip">${je.tips.join(" \xB7 ")}</span>`}Xi||oe("goal").addEventListener("click",i=>{i.target.closest("[data-brief]")&&(gr=!gr,Ot.write("briefOpen",gr),Cu())});var Wi=!1,Si=0,tf=0;Xi&&oe("goal").addEventListener("click",i=>{let e=i.target.closest("[data-step]"),t=i.target.closest("[data-act]")?.dataset.act;e?Eu(+e.dataset.step):t=="prev"?Eu(Si-1):t=="next"?Eu(Si+1):t=="hint"?(Wi=!Wi,Wi&&pf(),Pu()):t=="show"?sf(Si,Si):t=="all"&&sf(0,Ft.steps.length-1)});function Eu(i){let e=Math.max(0,Math.min(Ft.steps.length-1,i));e!=Si&&(Si=e,Wi&&pf(),Pu())}function pf(){let i=Ft.steps[Si].id;dn.hints[i]=(dn.hints[i]||0)+1,_r()}function Pu(){let i=Ft.steps;Re.stepIndex!=tf&&(tf=Re.stepIndex,Si=Math.min(Re.stepIndex,i.length-1));let e=Si,t=i[e],n=e<Re.stepIndex?"done":e==Re.stepIndex?"now":"later",s={done:"\u2713 Done",now:"\u25CF Now",later:"Coming up"}[n],{critical:r,minor:a}=Re.counts(),o=Re.maxMinor??xu,l=i.map((h,u)=>`<button class="${u<Re.stepIndex?"done":u==Re.stepIndex?"now":""} ${u==e?"view":""}" data-step="${u}" title="${u+1} \xB7 ${h.title}" aria-label="Step ${u+1}: ${h.title}"></button>`).join(""),c=(je.hints[t.id]||[]).map(h=>`<li>${h}</li>`).join("");oe("goal").innerHTML=`
    <div class="book-head">
      <button class="icon-btn" data-act="prev" ${e==0?"disabled":""} aria-label="Previous step">\u2039</button>
      <div class="book-title">
        <span class="eyebrow">Step ${e+1} of ${i.length} <span class="badge ${n}">${s}</span></span>
        <strong>${t.title}</strong>
      </div>
      <button class="icon-btn" data-act="next" ${e==i.length-1?"disabled":""} aria-label="Next step">\u203A</button>
    </div>
    <p class="exam-goal">${t.goal}</p>
    <div class="exam-dots">${l}</div>
    <div class="exam-faults"><span class="${r?"crit":""}">${r} critical</span><span class="${a>o?"crit":a?"minor":""}">${a} minor (max ${o})</span></div>
    ${Re.status?`<div class="exam-status" id="exam-status">${Re.status(Ke?Ke.sim:ht)}</div>`:""}
    <button class="btn small hint-toggle ${Wi?"on":""}" data-act="hint" aria-expanded="${Wi}">${Wi?"Hide hints \u25B4":"? Hints for this step \u25BE"}</button>
    ${Wi?`<div class="exam-hint">
      <ul class="hint-questions">${c}</ul>
      <div class="hint-actions"><button class="btn run small" data-act="show">\u25B6 Show me</button><button class="link-btn" data-act="all">${je.result?.demoAll||"Show the whole test"}</button></div>
    </div>`:""}
    ${Re.finished?`<p class="exam-done">${Re.passed?je.result?.passShort||"PASS":"Not yet"} \xB7 press Reset to start again.</p>`:""}
    <span class="tip">${je.tips.join(" \xB7 ")}</span>`}Cu();function Gl(i){oe("run").disabled=i||!!Ke,oe("stop").disabled=!i&&!Ke}function K_(i=df()){un&&Ta(un.result,!0),yr(),Lu(),ff(),Ea.clear(),Un.stop(),ht.reset(i),zl=0,Re.reset(),ni.clearPins(),rt.highlightBlock(null),Du(""),oe("win").hidden=!0,oe("result").hidden=!0}function Iu(i){if(i==null){ti("Put your blocks under \u201CWhen Started\u201D","bad");return}un&&Ta(un.result,!0),yr(),Lu(),ff(),rt.highlightBlock(null),oe("win").hidden=!0,oe("result").hidden=!0,Sf(),dn.runs++,kl={at:new Date().toISOString(),blocks:La(rt).statements,seed:ht.seed},_r(),Gl(!0),bi=0,Un.run(i)}oe("run").onclick=()=>Iu(Ki(rt));pn.ContextMenuRegistry.registry.register({id:"robotlab_run_from_here",scopeType:pn.ContextMenuRegistry.ScopeType.BLOCK,weight:-10,displayText:"\u25B6 Run from here",preconditionFn:i=>Ia(i.block)?Un.running||Ke?"disabled":"enabled":"hidden",callback:i=>Iu(Ki(rt,Ia(i.block)))});var Ea=new Map,Hl=null,mf=null,Nn=null,bs=[],J_=()=>({sim:ht.snapshot(),tracker:Re.snapshot(),pins:ni.pins.length,bubble:oe("bubble").hidden?"":oe("bubble").textContent});function ff(){for(let i of bs)rt.getBlockById(i)?.setWarningText(null);bs=[]}rt.addChangeListener(i=>{if(i.type!=pn.Events.BLOCK_CHANGE||!bs.length)return;let e=rt.getBlockById(i.blockId);for(;e&&!bs.includes(e.id);)e=e.getSurroundParent();e&&(e.setWarningText(null),bs=bs.filter(t=>t!=e.id))});var Q_={offroad:i=>[(i.z||0)>8?"Fell off the flyover!":"Off the road!",["flyover","merge"].includes(i.step)?"Turning too tight or too wide? Change the gap between the left and right speeds. Stopping too soon or too late? Change the cm.":"Check the distance (cm) and the turn before this point."],crash:i=>["Crash!",i.step=="park"?"Turned in the wrong place? Count the bays (50 cm each). Only turn in a lane, not between the cars.":"Stop earlier: use the distance sensor, or a shorter distance."],redlight:()=>["Ran a red light!","Wait until the colour sensor sees green before you cross the line."],stopsign:()=>["Didn\u2019t stop at the stop sign!","Stop on the red pad, then sleep for 2 seconds."],bump:()=>["Bump!",je.world.type=="warehouse"?"Check your distances. A raised fork can\u2019t slide under a pallet.":"Count the squares (40 cm each) and check which way it turns."]},gf=i=>(Ft.oops?.[i.type]||Q_[i.type])?.(i);function _f(i){if(!Un.running||Nn)return;Nn={fault:i,blockId:Hl,topId:mf,undone:!1},Un.stop();let e=Hl&&rt.getBlockById(Hl);e&&(e.setWarningText(gf(i)?.[1]||i.text),bs.push(e.id),rt.highlightBlock(e.id),rt.centerOnBlock(e.id)),yf()}function yf(){let{fault:i,undone:e,topId:t}=Nn,[n,s]=gf(i)||[i.text,""],r=Ft.steps?Ft.steps.findIndex(h=>h.id==i.step):-1,a=r>=0?`Step ${r+1} \xB7 ${Ft.steps[r].title} \xB7 ${i.time} s`:`${(i.time??ht.time).toFixed?.(1)??i.time} s`,o=Ea.has(t),l=rt.getBlockById(t)?.getPreviousBlock(),c=e&&l&&Ea.has(l.id);oe("oops").innerHTML=e?`
      <div class="oops-head"><span class="oops-icon back">\u21B6</span><div><strong>Moved back</strong><span>to just before the highlighted block</span></div></div>
      <p>Fix that block, then run again from there. Was the mistake earlier? Step back one more block.</p>
      <div class="row"><button class="btn" data-oops="close">Close</button>${c?'<button class="btn" data-oops="back1">\u21B6 One more block back</button>':""}<button class="btn run" data-oops="runfrom">\u25B6 Run from this block</button></div>`:`
      <div class="oops-head"><span class="oops-icon">!</span><div><strong>${n}</strong><span>${a}</span></div></div>
      <p>${s}</p>
      <p class="small">The block that was running is highlighted.</p>
      <div class="row"><button class="btn" data-oops="close">Close</button>${o?'<button class="btn run" data-oops="undo">\u21B6 Go back before this block</button>':""}</div>`,oe("oops").hidden=!1,vf()}function vf(){let i=oe("oops"),e=ni.robotOnScreen(ht),t=oe("view").getBoundingClientRect(),n=t.left+e.x,s=t.top+e.y;for(let r of["","right","left","top"]){i.className="oops "+r;let a=i.getBoundingClientRect();if(s<a.top-40||s>a.bottom+40||n<a.left-40||n>a.right+40)return}}function nf(i){let e=Ea.get(i);ht.restore(e.sim),zl=ht.bumps,Re.restore(e.tracker),ni.trimPins(e.pins),Du(e.bubble),Object.assign(Nn,{undone:!0,topId:i}),rt.highlightBlock(i),rt.centerOnBlock(i),yf()}function Lu(){Nn=null,oe("oops").hidden=!0}oe("oops").addEventListener("click",i=>{let e=i.target.closest("[data-oops]")?.dataset.oops;if(e=="close"&&(Lu(),rt.highlightBlock(null)),e=="undo"&&nf(Nn.topId),e=="back1"&&nf(rt.getBlockById(Nn.topId).getPreviousBlock().id),e=="runfrom"){let t=rt.getBlockById(Nn.topId);Iu(t?Ki(rt,t):Ki(rt))}});oe("stop").onclick=()=>{Un.stop(),yr()};oe("reset").onclick=()=>K_();oe("win-close").onclick=()=>{oe("win").hidden=!0};function ey(){if(lf)return ty();let{critical:i,minor:e}=Re.counts();Re.passed&&Sa.markDone(je.id);let t=Re.faults.map(n=>`<li class="${n.critical?"crit":""}">${n.time} s \xB7 ${n.critical?"Critical":"Minor"}: ${n.text}</li>`).join("");oe("result-card").className="card "+(Re.passed?"pass":"fail"),oe("result-card").innerHTML=Re.passed?`
      <div class="licence">
        <div class="plate">P</div>
        <div><span class="eyebrow">Robot Lab \xB7 Western Australia</span><h2>Driver\u2019s licence</h2><p>Passed in ${Re.finishedAt.toFixed(1)} s \xB7 ${e} minor fault${e==1?"":"s"}</p></div>
      </div>
      ${t?`<ul class="fault-list">${t}</ul>`:'<p class="clean">A clean drive. No faults at all.</p>'}
      <div class="row"><button class="btn" data-close>Keep going</button><button class="btn run" data-submit>\u2713 Submit</button></div>`:`
      <span class="eyebrow">Test result</span>
      <h2>Not yet</h2>
      <p>${i} critical \xB7 ${e} minor fault${e==1?"":"s"}. Fix these, then try again.</p>
      <ul class="fault-list">${t}</ul>
      <div class="row"><button class="btn" data-close>Close</button><button class="btn run" data-submit>\u2713 Submit anyway</button></div>`,oe("result-card").querySelector("[data-close]").onclick=()=>{oe("result").hidden=!0},oe("result-card").querySelector("[data-submit]").onclick=Vl,setTimeout(()=>{oe("result").hidden=!1},500)}function ty(){let{critical:i,minor:e}=Re.counts(),t=je.result||{},n=Re.result(),s=Re.passed&&Sa.saveMedal(je.id,n.medal);Re.passed&&Sa.markDone(je.id);let r=Re.faults.map(c=>`<li class="${c.critical?"crit":""}">${c.time} s \xB7 ${c.critical?"Critical":"Minor"}: ${c.text}</li>`).join(""),a=n.medal?n.medal[0].toUpperCase()+n.medal.slice(1):"",o=t.detail?t.detail(n,Re):`Finished in ${Re.finishedAt.toFixed(1)} s \xB7 ${e} minor fault${e==1?"":"s"}`,l=n.medal?`<div class="plate medal ${n.medal}">${{gold:"\u{1F947}",silver:"\u{1F948}",bronze:"\u{1F949}"}[n.medal]}</div>`:`<div class="plate emoji">${t.plate||"\u2605"}</div>`;oe("result-card").className="card "+(Re.passed?"pass":"fail"),oe("result-card").innerHTML=Re.passed?`
      <div class="licence">
        ${l}
        <div><span class="eyebrow">${t.passEyebrow||"Robot Lab"}${a?` \xB7 ${t.passTitle}`:""}</span><h2>${a?`${a} medal`:t.passTitle||"Complete!"}</h2><p>${o}</p></div>
      </div>
      ${n.medal&&n.targets?`<p class="medal-targets">\u{1F947} Gold \u2264 ${n.targets.gold} s \xB7 \u{1F948} Silver \u2264 ${n.targets.silver} s \xB7 \u{1F949} Bronze: finish${s?" \xB7 <b>New best!</b>":""}</p>`:""}
      ${t.extra?t.extra(n,Re):""}
      ${r?`<ul class="fault-list">${r}</ul>`:`<p class="clean">${t.clean||"Clean run. No faults at all."}</p>`}
      <div class="row"><button class="btn" data-close>Keep going</button><button class="btn run" data-submit>\u2713 Submit</button></div>`:`
      <span class="eyebrow">Result</span>
      <h2>${t.failTitle||"Not yet"}</h2>
      <p>${i} critical \xB7 ${e} minor fault${e==1?"":"s"} (max ${Re.maxMinor}). Fix these, then try again.</p>
      <ul class="fault-list">${r}</ul>
      <div class="row"><button class="btn" data-close>Close</button><button class="btn run" data-submit>\u2713 Submit anyway</button></div>`,oe("result-card").querySelector("[data-close]").onclick=()=>{oe("result").hidden=!0},oe("result-card").querySelector("[data-submit]").onclick=Vl,setTimeout(()=>{oe("result").hidden=!1},500)}oe("demo-stop").onclick=()=>yr();async function sf(i,e){un&&Ta(un.result,!0),yr(),Un.stop(),dn.demos=(dn.demos||0)+1,_r();let t=new Qi(Ft,Ft.demoSeed??1),n=ba(je,Ft),s=new ts(t),r={};for(Ke={sim:t,tracker:n,runner:s,to:e,token:r,playing:!1,endAt:null},oe("demo-label").textContent=i==e?`Demo \xB7 Step ${i+1}: ${Ft.steps[i].title}`:"Demo \xB7 the whole test",oe("demo-bar").hidden=!1,Nn&&(oe("oops").hidden=!0),Gl(!1),ni.setGhost(!0),s.run(Ft.reference);Ke?.token==r&&s.running&&n.stepIndex<i;){for(let a=0;a<200&&n.stepIndex<i&&s.running;a++)await Ga(t,s,()=>n.update(t));await new Promise(a=>setTimeout(a,0))}Ke?.token==r&&(t.trail=[{x:t.pose.x,y:t.pose.y,z:t.elev}],Ke.playing=!0)}function yr(){Ke&&(Ke.runner.stop(),Ke=null,ni.setGhost(!1),oe("demo-bar").hidden=!0,Nn&&(oe("oops").hidden=!1,vf()),Gl(Un.running))}var ny=()=>new Date().toISOString().slice(0,10),xf=()=>pn.serialization.workspaces.save(rt);oe("export").onclick=async()=>{let{text:i}=await Su({type:"save",mission:je,workspace:xf(),stats:dn});wu(`${je.title} - my code - ${ny()}.txt`,i),ti("Exported. Use Import to load it next time.")};oe("import").onclick=()=>oe("open-file").click();oe("open-file").onchange=async i=>{let e=i.target.files[0];if(i.target.value="",!e)return;let t;try{t=Qm(await e.text())}catch{ti("That isn\u2019t a Robot Lab file","bad");return}let n=Bl.find(r=>r.id==t.mission?.id)||je,s=Z_(uf(n.id),{...t.stats,history:t.history});if(Ot.write(Ru(n.id),s),n.id!=je.id){Ot.write(Au(n.id),t.workspace),location.href=`mission.html?m=${n.id}`;return}dn=s,Un.stop(),hf(t.workspace),cf(),ti("Code imported")};var iy=oe("submit-dialog");function Vl(){oe("win").hidden=!0,oe("result").hidden=!0,oe("submit-error").hidden=!0,oe("student-name").value=Ot.read("name",""),iy.showModal()}oe("submit").onclick=Vl;oe("win-submit").onclick=Vl;oe("submit-form").addEventListener("submit",async i=>{if(i.submitter?.value!="ok")return;let e=ef(oe("student-name").value);if(e.split(" ").length<2){i.preventDefault(),oe("submit-error").hidden=!1;return}Ot.write("name",e),oe("submit-go").disabled=!0,ti("Checking your code\u2026");try{let{text:t}=await Su({type:"submission",name:e,mission:je,workspace:xf(),stats:dn});wu(`${je.title} - ${e}.txt`,t),ti("File downloaded. Hand it in!")}finally{oe("submit-go").disabled=!1}});var wa=1,bi=0,Tu=!1,zl=0;function sy(){Re.update(ht),!Xi&&ht.bumps>zl&&(zl=ht.bumps,_f({type:"bump",text:"Bumped into something",critical:!0,time:Math.round(ht.time*10)/10}))}async function rf(i,e,t){if(Tu)return;Tu=!0;let n=0;for(;e.running&&bi>=.01&&n<80;)await Ga(i,e,i===ht?sy:()=>t.update(i)),bi-=.01,n++;n>=80&&(bi=0),Tu=!1}var af=performance.now();function Mf(i){let e=Math.min((i-af)/1e3,.1);if(af=i,Ke?.playing)bi+=e*wa,rf(Ke.sim,Ke.runner,Ke.tracker),Ke.endAt==null&&(Ke.tracker.stepIndex>Ke.to||!Ke.runner.running)&&(Ke.endAt=Ke.sim.time+1),Ke.runner.running||(Ke.idle=(Ke.idle||0)+e),Ke.endAt!=null&&(Ke.sim.time>=Ke.endAt||Ke.idle>1)&&yr();else if(Un.running)bi+=e*wa,rf(ht,Un,Re);else if(un)for(bi+=e*wa;un&&bi>=.01;)ht.step(.01),Re.update(ht),bi-=.01,un.left-=.01,(Re.finished||un.left<=1e-9)&&Ta(un.result);let t=Ke?Ke.sim:ht;if(Re.status){let n=oe("exam-status"),s=(Ke?Ke.tracker:Re).status(t);n&&n.innerHTML!=s&&(n.innerHTML=s)}ni.update(t),ay(t),ry(t),requestAnimationFrame(Mf)}requestAnimationFrame(Mf);function ry(i){oe("s-color").textContent=i.colorName(),oe("s-distance").textContent=`${i.distance().toFixed(0)} cm`,oe("s-gyro").textContent=`${i.gyro()}\xB0`,oe("s-touch").textContent=i.touchPressed()?"pressed":"released",i.fork&&(oe("s-fork").textContent=i.carried?`up \xB7 ${i.carried.color}`:i.fork.height>0?"up":"down")}function Du(i){let e=oe("bubble");e.textContent=i,e.hidden=!i}function ay(i){let e=oe("bubble");if(e.hidden)return;let t=ni.robotOnScreen(i);e.style.transform=`translate(${t.x}px, ${t.y}px) translate(-50%, -100%)`}function bf(i,e){let t=oe(i);t.addEventListener("click",n=>{let s=n.target.closest("button");s&&(t.querySelectorAll("button").forEach(r=>r.classList.toggle("on",r==s)),e(s.dataset))})}bf("camera",i=>ni.setMode(i.mode));bf("speed",i=>{wa=+i.speed});var Vi=oe("gutter");Vi.addEventListener("pointerdown",i=>{Vi.setPointerCapture(i.pointerId),Vi.classList.add("dragging");let e=oe("split").getBoundingClientRect(),t=s=>{let r=Math.min(75,Math.max(25,(s.clientX-e.left)/e.width*100));oe("split").style.setProperty("--code-width",r+"%"),pn.svgResize(rt)},n=()=>{Vi.classList.remove("dragging"),Vi.removeEventListener("pointermove",t),Vi.removeEventListener("pointerup",n)};Vi.addEventListener("pointermove",t),Vi.addEventListener("pointerup",n)});new ResizeObserver(()=>pn.svgResize(rt)).observe(oe("blockly"));var of;function ti(i,e=""){let t=oe("toast");t.textContent=i,t.className="toast show "+e,clearTimeout(of),of=setTimeout(()=>t.classList.remove("show"),2600)}var fr;function Sf(){try{fr=fr||new AudioContext,fr.state=="suspended"&&fr.resume()}catch{fr=null}return fr}function oy(i,e){let t=Sf();if(!t||e<=0)return;let n=e/wa,s=t.createOscillator(),r=t.createGain();s.type="square",s.frequency.value=i;let a=t.currentTime;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.08,a+.01),r.gain.setValueAtTime(.08,a+Math.max(.01,n-.03)),r.gain.exponentialRampToValueAtTime(1e-4,a+n),s.connect(r).connect(t.destination),s.start(a),s.stop(a+n+.02)}})();
