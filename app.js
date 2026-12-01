(function(){
'use strict';
var VERSION=52;
var CFG={url:'https://asspafenydsxstzjzamd.supabase.co',key:'sb_publishable_K5Cl28QkC_4IBvUPp8lQrg_dfmdL5kh'};
var T={
mn:{
 hintPin:'Туршилтын код: 1234', enterPin:'Нэвтрэх 4 оронтой кодоо оруулна уу', wrongPin:'Код буруу байна. Дахин оруулна уу.', del:'Арилгах',
 faceNote:'Face ID нь жинхэнэ утасны app дээр ажиллана. Туршилтад кодоор нэвтэрнэ.',
 email:'Имэйл хаяг', errEmail:'Имэйл хаягаа зөв оруулна уу.', forgot:'Кодоо мартсан уу?', forgotNote:'Жинхэнэ app-д бүртгэлтэй имэйл рүү тань код шинэчлэх холбоос очно. Туршилтад имэйл илгээгдэхгүй тул “Туршилтыг шинээр эхлүүлэх” эсвэл 1234 кодыг ашиглана уу.', suInvite2:'Багш тань таныг бүртгэхэд имэйл рүү тань урилгын код ирнэ. Тэр кодоор л бүртгүүлнэ.',
 newUser:'Шинэ гишүүн үү? Урилгын кодоор бүртгүүлэх', yourPin:'Өөрийн үүсгэсэн кодоор нэвтэрнэ.', suStep:'Алхам',
 su1:'Урилгын код', su2:'Дүрэм, гэрээ', su3:'Таны мэдээлэл', su4:'Нэвтрэх код үүсгэх',
 suInvite:'Багш тань таныг бүртгэхэд утсанд тань урилгын код ирнэ. Тэр кодоор л бүртгүүлнэ.', phone:'Утасны дугаар (8 орон)', code:'Урилгын код', codeHint:'Туршилтын урилгын код: KUNABA',
 agreeText:'Багц 1 сарын хугацаатай: 12 эсвэл 20 хичээл. Чөлөөг хичээлээс 24 цагийн өмнө хүснэ, сард дээд тал нь 3 удаа. Чөлөө авсан хичээл дараа сар руу шилжинэ. Таны жин, хэмжээ, зураг зөвхөн танд болон багшид тань харагдана.',
 agree1:'Дүрэм, гэрээг уншиж зөвшөөрч байна.', agree2:'Хувийн болон эрүүл мэндийн мэдээллээ багшдаа харуулахыг зөвшөөрч байна.',
 fName:'Нэр', fGender:'Хүйс', male:'Эрэгтэй', female:'Эмэгтэй', fGoal:'Зорилго', g1:'Жин хасах', g2:'Булчин нэмэх', g3:'Эрүүл, чийрэг байх',
 fPin:'4 оронтой код', fPin2:'Кодоо давтах', nextBtn:'Үргэлжлүүлэх', createBtn:'Бүртгэл үүсгэх',
 errPhone:'Утасны дугаар 8 оронтой байх ёстой.', errCode:'Урилгын код буруу байна.', errAgree:'Үргэлжлүүлэхийн тулд хоёр зөвшөөрлийг чагтална уу.', errName:'Нэрээ оруулна уу.', errPin:'Код 4 оронтой тоо байх ёстой.', errPin2:'Хоёр код таарахгүй байна.', welcome:'Бүртгэл үүслээ. Тавтай морил!',
 roleM:'Гишүүн', roleC:'Багш', hintCoach:'Багшийн туршилтын код: 0000', cTitle:'Миний гишүүд', cAdd:'+ Гишүүн нэмэх', cClose:'Хаах', cName:'Гишүүний нэр', cPack:'Багц',
 p12:'12 хичээл · 1,500,000 ₮', p20:'20 хичээл · 2,500,000 ₮', cSend:'Урилга үүсгэх', cMade:'Урилга үүслээ.', errDup:'Энэ имэйлээр урилга аль хэдийн үүссэн байна.',
 cInviteNote:'Жинхэнэ app-д энэ код гишүүний имэйл рүү автоматаар очно. Туршилтад имэйл илгээгдэхгүй тул кодыг өөрөө дамжуулна.',
 cPending:'Урилга хүлээгдэж буй', cJoined:'Бүртгүүлсэн', cCancel:'Урилга цуцлах', cLeft:'үлдсэн', cReset:'Нэвтрэх кодыг шинэчлэх', cNewPin:'Шинэ нэвтрэх код', cTell:'Гишүүндээ хэлж өгнө үү.',
 cLive:'Туршилтын гишүүн · гишүүний талд хийсэн зүйл энд шууд харагдана', cSample:'Жишээ гишүүд', cInvites:'Урилгууд', cActive:'идэвхтэй', cWaiting:'урилга хүлээгдэж буй',
 cMonths:'Багцын сарууд', cAddMonth:'Сар нэмэх', cPaid:'Төлсөн', cUnpaid:'Төлөөгүй', cMarkPaid:'Төлсөн болгох', cMarkUnpaid:'Төлөөгүй болгох', cRemove:'Сүүлийн сарыг хасах', cPaidNow:'Төлбөрөө төлсөн', cMonthAdded:'Сар нэмэгдлээ. Гишүүний Хуваарь дээр харагдана.',
 paidUntil:'төлөгдсөн', payFor:'Төлбөр хүлээгдэж буй', nextPay:'Дараагийн төлбөр',
 bOpen:'Хөтөлбөр зохиох', bTitle:'Хөтөлбөр зохиох', bFocus:'Чиглэл', bShow:'Гишүүний апп дээр харуулах', bShowHint:'Унтраавал гишүүнд “Багштай хамт” гэж л харагдана.', bOn:'Асаалттай', bOff:'Унтраалттай',
 bSel:'Сонгосон хөдөлгөөн', bEmpty:'Доорх сангаас хөдөлгөөн сонгож нэмнэ.', bLib:'Хөдөлгөөний сан', bSets:'Сет', bReps:'Давталт', bKg:'Жин, кг', bRemove:'Хасах', bAdded:'Нэмсэн',
 bNote:'Гишүүнд үлдээх тэмдэглэл', bSave:'Хадгалаад буцах', bSaved:'Хөтөлбөр хадгалагдлаа. Гишүүний талд шинэчлэгдсэн.', noteLbl:'Багшийн тэмдэглэл', noProg:'Багш хөтөлбөр оруулаагүй байна.',
 cat_legs:'Хөл', cat_glutes:'Өгзөг', cat_chest:'Цээж', cat_back:'Нуруу', cat_shoulders:'Мөр', cat_arms:'Гар', cat_abs:'Хэвлий', cat_whole:'Бүх бие',
 eq_bb:'Штанг', eq_sm:'Смит машин', eq_db:'Гантель', eq_kb:'Гир', eq_mc:'Тренажёр', eq_cb:'Кабель', eq_bw:'Өөрийн жин', eq_ot:'Бусад хэрэгсэл', eq_mine:'Миний нэмсэн', lg_coach:'Багштай', lg_solo:'Бие даасан', lg_cardio:'Кардио', lg_abs:'Хэвлий', shoulders:'Мөр', full:'Бүх бие',
 sOpen:'Хичээл тэмдэглэх', sTitle:'Багштай хичээл', sHint:'Хичээлийн үеэр хийсэн хөдөлгөөн, жин, давталт, сетээ бөглөнө. Дуусгахад гишүүний тухайн өдрийн түүхэнд хадгалагдана.', sCopy:'Хөтөлбөрөөс хуулах',
 sDone:'Хийсэн хөдөлгөөн', sNote:'Хичээлийн тэмдэглэл', sFinish:'Хичээл дуусгах', sEmpty:'Дор хаяж нэг хөдөлгөөн нэмнэ үү.', sSaved:'Хичээл хадгалагдлаа. Багцаас 1 хичээл хасагдаж, гишүүний түүхэнд орлоо.',
 hist:'Түүх', hEmpty:'Одоогоор түүх алга. Дасгалаа дуусгах эсвэл багштай хичээл орсны дараа энд харагдана.', hCoach:'Багштай хичээл', hSolo:'Бие даасан дасгал',
 xTitle:'Өөрийн хөдөлгөөн нэмэх', xMn:'Хөдөлгөөний нэр', xEn:'Англи нэр (заавал биш)', xAdd:'Санд нэмэх', xIn:'ангилалд нэмэгдэнэ.', xAdded:'Хөдөлгөөн санд нэмэгдлээ.', xDup:'Ийм нэртэй хөдөлгөөн энэ ангилалд байна.', xMine:'Миний нэмсэн', xDel:'Сангаас хасах',
 sAddSet:'+ Сет нэмэх', sDelSet:'Сет хасах', sKg:'кг', sReps:'давталт',
 didIt:'Хийсэн', setHint:'Сет бүрийн бодит жин, давталтаа засаад “Хийсэн” дарна.',
 rTitle:'Нэршил засах', rEdit:'Нэр солих', rSave:'Хадгалах', rCancel:'Болих', rReset:'Анхны нэр', rSaved:'Нэр солигдлоо. Хөтөлбөр, түүхэнд шинэ нэрээр харагдана.',
 viewBtn:'Харах', hiddenNote:'Багш энэ дасгалыг хамт хийлгэхээр тохируулсан тул хөтөлбөр харагдахгүй.',
 gm:'Өглөөний мэнд', ga:'Өдрийн мэнд', ge:'Оройн мэнд', name:'Тэмүүлэн',
 home:'Нүүр', sched:'Хуваарь', body:'Таны биеийн өөрчлөлт', since:'Эхэлснээс хойш · 12 долоо хоног',
 waist:'Бүсэлхий −7 см', hip:'Ташаа −4 см', chest:'Цээж −2 см', thigh:'Гуя −3 см', arm:'Бугалга +1.5 см', weight:'Жин −6.2 кг',
 next:'Дараагийн хичээл', withCoach:'Багштай', left:'хичээл үлдсэн', noNext:'Товлосон хичээл алга',
 streak:'долоо хоног тасралтгүй', level:'Түвшин', pts:'оноо', done:'Биелэлт',
 tasks:'Энэ долоо хоногийн даалгавар', workout:'Дасгал', cardio:'Кардио', min:'минут', start:'Эхлэх', cont:'Үргэлжлүүлэх',
 chestArms:'Цээж, гар', back:'Нуруу, бицепс', legs:'Хөл', coachLed:'Багштай хамт · хөтөлбөрийг багш удирдана', coachMarks:'Багш ирцийг тэмдэглэнэ',
 enterMin:'Минут оруулах', save:'Хадгалах', didMin:'Хийсэн минут', photoLater:'Зургаас таних нь дараагийн шатанд орно. Одоохондоо минутаа гараар оруулна.',
 cardioDone:'Даалгавар биеллээ!', cardioPart:'Даалгавар дутуу байна. Хийсэн минутын оноо орлоо:', badMin:'1-ээс 300 хүртэлх тоо оруулна уу.',
 exercises:'хөдөлгөөн', setsDone:'сет дууссан', set:'Сет', finish:'Дасгал дуусгах · +50 оноо', finishMore:'Бүх сетээ тэмдэглээд дуусгана', finished:'Дасгал дууслаа! +50 оноо', backHome:'Буцах',
 coachNote:'Багшийн тэмдэглэл: Суултыг гүн хий, сүүлийн сетэд жин бүү нэм. Сет хооронд 90 секунд амар.',
 squat:'Штангтай суулт', press:'Хөлний пресс', lunge:'Урагш алхалт', ext:'Хөл тэнийлгэх', calf:'Шилбэ өргөлт', kg:'кг',
 pack:'сарын багц', sessions:'хичээл', attended:'орсон', leave:'чөлөө', carried:'хичээл дараа сар руу шилжинэ',
 pay:'Төлбөр төлөх өдөр', payNote:'Төлбөр одоогоор app-аас гадуур хийгдэнэ.',
 upcoming:'Ирэх хичээлүүд', askLeave:'Чөлөө хүсэх', cancel:'Цуцлах', onLeave:'Чөлөө хүссэн',
 rule:'Чөлөөг хичээлээс 24 цагийн өмнө хүснэ, сард дээд тал нь 12 хичээлийн багцад 2 удаа, 20 хичээлийн багцад 3 удаа. Чөлөө авсан хичээл дараа сар руу шилжинэ.',
 late:'Хичээл эхлэхэд 24 цаг хүрэхгүй үлдсэн тул чөлөө авах боломжгүй.', noLeave:'Тэр сарын чөлөөний эрхээ бүрэн ашигласан байна.', leaveOk:'Чөлөөний хүсэлт багшид илгээгдлээ.', leaveOff:'Чөлөөний хүсэлт цуцлагдлаа.',
 lgS:'Багштай хичээл', lgL:'Чөлөө', lgP:'Төлбөр', lgT:'Өнөөдөр',
 lang:'English', reset:'Туршилтыг шинээр эхлүүлэх', logout:'Гарах', resetOk:'Туршилтын өгөгдөл шинэчлэгдлээ.',
 wd:['Ня','Да','Мя','Лх','Пү','Ба','Бя'], wdf:['Ням','Даваа','Мягмар','Лхагва','Пүрэв','Баасан','Бямба'], demo:'Туршилтын хувилбар · жишээ өгөгдөл'
},
en:{
 hintPin:'Demo code: 1234', enterPin:'Enter your 4-digit code', wrongPin:'Wrong code. Try again.', del:'Delete',
 faceNote:'Face ID works in the real phone app. The demo uses the code.',
 email:'Email address', errEmail:'Enter a valid email address.', forgot:'Forgot your code?', forgotNote:'In the real app a reset link goes to your registered email. The demo sends no email, so use code 1234 or restart the demo.', suInvite2:'Your coach registers you first, then an invite code arrives by email. You sign up with that code.',
 newUser:'New member? Sign up with an invite code', yourPin:'Log in with the code you created.', suStep:'Step',
 su1:'Invite code', su2:'Rules and agreement', su3:'About you', su4:'Create your login code',
 suInvite:'Your coach registers you first, then an invite code arrives by text. You sign up with that code.', phone:'Phone number (8 digits)', code:'Invite code', codeHint:'Demo invite code: KUNABA',
 agreeText:'A package lasts 1 month: 12 or 20 sessions. Request leave at least 24 hours before a session, up to 3 times a month. A session on leave moves to next month. Your weight, measurements and photos are visible only to you and your coach.',
 agree1:'I have read and accept the rules and agreement.', agree2:'I allow my coach to see my personal and health information.',
 fName:'Name', fGender:'Gender', male:'Male', female:'Female', fGoal:'Goal', g1:'Lose weight', g2:'Build muscle', g3:'Stay healthy and fit',
 fPin:'4-digit code', fPin2:'Repeat the code', nextBtn:'Continue', createBtn:'Create account',
 errPhone:'The phone number must have 8 digits.', errCode:'The invite code is wrong.', errAgree:'Tick both boxes to continue.', errName:'Enter your name.', errPin:'The code must be 4 digits.', errPin2:'The two codes do not match.', welcome:'Account created. Welcome!',
 roleM:'Member', roleC:'Coach', hintCoach:'Coach demo code: 0000', cTitle:'My members', cAdd:'+ Add member', cClose:'Close', cName:"Member's name", cPack:'Package',
 p12:'12 sessions · 1,500,000 ₮', p20:'20 sessions · 2,500,000 ₮', cSend:'Create invite', cMade:'Invite created.', errDup:'An invite already exists for this email.',
 cInviteNote:'In the real app this code goes to the member by email automatically. The demo sends no email, so pass the code on yourself.',
 cPending:'Invite pending', cJoined:'Signed up', cCancel:'Cancel invite', cLeft:'left', cReset:'Reset login code', cNewPin:'New login code', cTell:'Tell your member.',
 cLive:'Demo member · what you do on the member side shows here', cSample:'Sample members', cInvites:'Invites', cActive:'active', cWaiting:'invites pending',
 cMonths:'Package months', cAddMonth:'Add month', cPaid:'Paid', cUnpaid:'Unpaid', cMarkPaid:'Mark as paid', cMarkUnpaid:'Mark as unpaid', cRemove:'Remove last month', cPaidNow:'Already paid', cMonthAdded:'Month added. It shows on the member\'s Schedule.',
 paidUntil:'Paid:', payFor:'Payment pending', nextPay:'Next payment',
 bOpen:'Build program', bTitle:'Build program', bFocus:'Focus', bShow:"Show in the member's app", bShowHint:'When off, the member only sees “With coach”.', bOn:'On', bOff:'Off',
 bSel:'Selected exercises', bEmpty:'Pick exercises from the library below.', bLib:'Exercise library', bSets:'Sets', bReps:'Reps', bKg:'Weight, kg', bRemove:'Remove', bAdded:'Added',
 bNote:'Note for the member', bSave:'Save and go back', bSaved:"Program saved. The member's side is updated.", noteLbl:"Coach's note", noProg:'Your coach has not added a program yet.',
 cat_legs:'Legs', cat_glutes:'Glutes', cat_chest:'Chest', cat_back:'Back', cat_shoulders:'Shoulders', cat_arms:'Arms', cat_abs:'Abs', cat_whole:'Full body',
 eq_bb:'Barbell', eq_sm:'Smith machine', eq_db:'Dumbbell', eq_kb:'Kettlebell', eq_mc:'Machine', eq_cb:'Cable', eq_bw:'Bodyweight', eq_ot:'Other equipment', eq_mine:'My own', lg_coach:'Coach', lg_solo:'Solo', lg_cardio:'Cardio', lg_abs:'Abs', shoulders:'Shoulders', full:'Full body',
 sOpen:'Log a session', sTitle:'Coach session', sHint:'Fill in the exercises, weight, reps and sets done in the session. When you finish, it is saved to the member\'s history for that day.', sCopy:'Copy from program',
 sDone:'Exercises done', sNote:'Session note', sFinish:'Finish session', sEmpty:'Add at least one exercise.', sSaved:"Session saved. One session was taken from the package and added to the member's history.",
 hist:'History', hEmpty:'No history yet. It appears here after you finish a workout or a coach session.', hCoach:'Coach session', hSolo:'Solo workout',
 xTitle:'Add your own exercise', xMn:'Exercise name', xEn:'English name (optional)', xAdd:'Add to library', xIn:'is the category it goes into.', xAdded:'Exercise added to the library.', xDup:'An exercise with this name is already in this category.', xMine:'Added by me', xDel:'Remove from library',
 sAddSet:'+ Add set', sDelSet:'Remove set', sKg:'kg', sReps:'reps',
 didIt:'Done', setHint:'Adjust the real weight and reps for each set, then tap “Done”.',
 rTitle:'Edit names', rEdit:'Rename', rSave:'Save', rCancel:'Cancel', rReset:'Original name', rSaved:'Name changed. Programs and history now show the new name.',
 viewBtn:'View', hiddenNote:'Your coach set this workout to be done together, so the program is not shown.',
 gm:'Good morning', ga:'Good afternoon', ge:'Good evening', name:'Temuulen',
 home:'Home', sched:'Schedule', body:'Your body changes', since:'Since you started · 12 weeks',
 waist:'Waist −7 cm', hip:'Hips −4 cm', chest:'Chest −2 cm', thigh:'Thigh −3 cm', arm:'Arm +1.5 cm', weight:'Weight −6.2 kg',
 next:'Next session', withCoach:'With coach', left:'sessions left', noNext:'No session booked',
 streak:'week streak', level:'Level', pts:'pts', done:'Completion',
 tasks:"This week's tasks", workout:'Workout', cardio:'Cardio', min:'min', start:'Start', cont:'Continue',
 chestArms:'Chest, arms', back:'Back, biceps', legs:'Legs', coachLed:'With coach · your coach leads the program', coachMarks:'Your coach marks attendance',
 enterMin:'Enter minutes', save:'Save', didMin:'Minutes done', photoLater:'Photo recognition comes in the next stage. For now, type your minutes.',
 cardioDone:'Task complete!', cardioPart:'Task not complete yet. Points for the minutes you did:', badMin:'Enter a number from 1 to 300.',
 exercises:'exercises', setsDone:'sets done', set:'Set', finish:'Finish workout · +50 pts', finishMore:'Mark every set to finish', finished:'Workout finished! +50 pts', backHome:'Back',
 coachNote:"Coach's note: Squat deep, don't add weight on the last set. Rest 90 seconds between sets.",
 squat:'Barbell squat', press:'Leg press', lunge:'Walking lunge', ext:'Leg extension', calf:'Calf raise', kg:'kg',
 pack:'package', sessions:'sessions', attended:'attended', leave:'leave', carried:'session(s) move to next month',
 pay:'Payment due', payNote:'Payment is handled outside the app for now.',
 upcoming:'Upcoming sessions', askLeave:'Request leave', cancel:'Cancel', onLeave:'Leave requested',
 rule:'Request leave at least 24 hours before a session, up to 2 times a month on the 12-session package and 3 times on the 20-session package. A session on leave moves to next month.',
 late:'Less than 24 hours until the session, so leave is not available.', noLeave:'You have used all your leaves for that month.', leaveOk:'Leave request sent to your coach.', leaveOff:'Leave request cancelled.',
 lgS:'Coach session', lgL:'Leave', lgP:'Payment', lgT:'Today',
 lang:'Монгол', reset:'Restart the demo', logout:'Log out', resetOk:'Demo data was reset.',
 wd:['Su','Mo','Tu','We','Th','Fr','Sa'], wdf:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], demo:'Demo version · sample data',
 months:['January','February','March','April','May','June','July','August','September','October','November','December']
}};
Object.assign(T.mn,{
 acOpen:'Миний мэдээлэл, нууц үг', acOpenCoach:'Нууц үг солих', acT:'Миний мэдээлэл', acSave:'Хадгалах', acSaved:'Мэдээлэл хадгалагдлаа.', acPwT:'Нууц үг солих', acPwNote:'Шинэ нууц үгээ хоёр удаа бичнэ үү. Дараагийн удаа нэвтрэхдээ шинэ нууц үгээ ашиглана.', acPwBtn:'Нууц үг солих', acEmail:'Нэвтрэх имэйл', acEmailNote:'Имэйлийг солих бол багштайгаа холбогдоно уу.',
 nfT:'Аль сануулгыг авах вэ', nf_train:'Хичээл, дасгал, кардио', nf_meal:'Хоолны цаг', nf_water:'Ус уух', nfOn:'асаалттай', nfOff:'унтраалттай',
 inOpen:'Заавар харах', inSkip:'Алгасах', inNext:'Дараах', inBack:'Буцах', inDone:'Эхлэх', inStep:'Алхам',
 in1T:'Kunaba-д тавтай морил', in1B:'Энэ апп таны багштай хамт бэлтгэл хийх туслах юм. Эндээс та:', in1a:'Долоо хоногийн хөтөлбөр, даалгавраа харна', in1b:'Хичээлийн хуваарь, чөлөөгөө зохицуулна', in1c:'Хоолны зөвлөгөө, сануулга авна', in1d:'Багштайгаа чатаар холбогдоно',
 in2T:'Аппыг нүүр дэлгэцэндээ нэмээрэй', in2B:'Ингэвэл жирийн апп шиг нэг дараад нээгдэнэ, сануулга ч ирдэг болно.', in2Done:'Апп нүүр дэлгэцээс нээгдсэн байна. Энэ алхам бэлэн.', in2Ios:'iPhone дээр (Safari):', in2Ios1:'Доод талын “Хуваалцах” товчийг дарна (дөрвөлжин дотор дээш сумтай).', in2Ios2:'“Add to Home Screen” буюу “Нүүр дэлгэцэнд нэмэх”-ийг сонгоно.', in2Ios3:'“Add” дарна. Дараа нь нүүр дэлгэц дээрх Kunaba-г нээж нэвтэрнэ.', in2And:'Android дээр (Chrome):', in2And1:'Баруун дээд буланд гурван цэг дээр дарна.', in2And2:'“Install app” буюу “Нүүр дэлгэцэнд нэмэх”-ийг сонгоно.', in2Btn:'Одоо суулгах', in2Pc:'Компьютер дээр хөтчийн хаягийн мөрний баруун талд суулгах дүрс гарна. Гэхдээ утсан дээрээ нэмэх нь илүү хэрэгтэй.',
 in3T:'Сануулгаа асаагаарай', in3B:'Хичээлийн цаг, хоолны цаг, ус уухыг утас тань өөрөө сануулна. Шөнө 22:00-оос өглөө 08:00 хүртэл сануулга ирэхгүй.', in3On:'Сануулга асаалттай байна.', in3Ios:'iPhone дээр сануулга зөвхөн нүүр дэлгэцээс нээсэн апп дээр ажиллана. Өмнөх алхмыг хийгээд, тэндээс нээсний дараа цэс (☰) → “Сануулга асаах” дарна уу.', in3No:'Энэ хөтөч сануулга дэмжихгүй байна. Утсан дээрээ аппыг нүүр дэлгэцэнд нэмээд оролдоно уу.', in3Later:'Дараа нь цэс (☰) дотроос асааж, төрлөөр нь унтрааж болно.',
 in4T:'Яаж ашиглах вэ', in4a:'“Нүүр” дээр өнөөдрийн даалгавар, оноо, дараагийн хичээл харагдана.', in4b:'Даалгавраа биелүүлэх бүрт оноо авна. Долоо хоногийн бүх даалгавраа хийвэл нэмэлт оноотой.', in4c:'“Хуваарь” дээр хичээлээ харж, 24 цагийн өмнө чөлөө хүснэ.', in4d:'“Түүх” дээр хийсэн дасгал, ахицын графикаа харна.', in4e:'Асуух зүйл гарвал “Чат”-аар багшдаа бичээрэй.',
 smT:'Дасгал дууслаа!', smSub:'Сайн ажиллалаа', smVol:'нийт өргөсөн', smSets:'сет', smEx:'хөдөлгөөн', smKcal:'ккал шатаасан', smPts:'оноо авсан', smRec:'Шинэ рекорд', smWas:'өмнө', smHome:'Нүүр рүү буцах', smHist:'Түүхээс харах', rcBadge:'рекорд', rcT:'Хувийн рекорд', rcNote:'Дасгал бүрт өргөсөн хамгийн их жин',
 hmWeek:'Энэ долоо хоног', hmTasksOf:'даалгавар', hmStreak:'долоо хоног дараалан', hmPts:'оноо', hmLvl:'түвшин', hmLeft:'хичээл үлдсэн', hmToday:'Өнөөдрийн хуваарь', hmNothing:'Өнөөдөр товлосон зүйл алга.', hmFromList:'Доорх даалгавруудаас хийж болно.', hmNextSess:'Дараагийн хичээл', hmOnLeave:'чөлөөтэй', hmAllDone:'Энэ долоо хоногийн бүх даалгавар биеллээ. Сайн байна!', hmDoneMark:'биелсэн', hmTaskToday:'Өнөөдрийн даалгавар',
 pgT:'Ахиц', pgBody:'Биеийн хэмжээ', pgLift:'Дасгалын жин', pgLiftNote:'Хичээл бүрийн хамгийн их өргөсөн жин', pgEx:'Дасгал сонгох', pgNone:'График гарахын тулд дор хаяж хоёр хэмжилт эсвэл нэг дасгалыг хоёр удаа бүртгэсэн байх хэрэгтэй.', pgNeed2:'Энэ үзүүлэлтээр хоёр ба түүнээс дээш хэмжилт хэрэгтэй.', pgFirst:'Эхэнд', pgNow:'Одоо', pgTap:'Цэг дээр дарж тоог харна.', secChart:'Ахицын график',
 ovT:'Өнөөдрийн тойм', ovSess:'Өнөөдрийн хичээл', ovNoSess:'Өнөөдөр багштай хичээл алга.', ovNext:'Дараагийнх', ovDoneN:'орсон', ovLeaveN:'чөлөөтэй', ovPay:'Төлбөр хүлээгдэж буй', ovEnd:'Багц дуусаж байна', ovLeft:'үлдсэн', ovQuiet:'Идэвхгүй байгаа', ovDays:'хоног', ovNever:'нэг ч удаа ороогүй', ovAllGood:'Анхаарах зүйл алга. Бүх зүйл хэвийн.', ovSee:'Хуваарь харах',
 pcT:'Багцууд', pcNote:'Багцын хичээлийн тоо, үнэ, гишүүн сард өөрөө авч болох чөлөөний тоог эндээс тохируулна. Үнээ өөрчлөхөд өмнө бүртгэсэн саруудын үнэ хэвээр үлдэнэ.', pcN:'Хичээлийн тоо', pcPrice:'Үнэ (₮)', pcLeaves:'Сард авах чөлөө', pcAdd:'+ Багц нэмэх', pcDel:'Хасах', pcSave:'Багцуудыг хадгалах', pcSaved:'Багцууд хадгалагдлаа.', pcBadN:'Хичээлийн тоог 1-ээс 60 хооронд оруулна уу.', pcBadPrice:'Үнийг зөв оруулна уу (0-ээс 100,000,000).', pcBadLeaves:'Чөлөөний тоог 0-ээс 10 хооронд оруулна уу.', pcDup:'Ижил хичээлийн тоотой хоёр багц байж болохгүй.', pcMax:'6 хүртэл багц бүртгэнэ.', pcMin:'Дор хаяж нэг багц байх ёстой.',
 bkT:'Мэдээллийн нөөц', bkNote:'Бүх гишүүд, хөтөлбөр, хуваарь, түүх, чат, төлбөрийн бүртгэлийг нэг файл болгож таны төхөөрөмжид хадгална. Долоо хоногт нэг удаа татаж авахыг зөвлөж байна.', bkBtn:'Нөөц бэлдэх', bkSave:'Файл хадгалах', bkReady:'Нөөц бэлэн боллоо. Одоо “Файл хадгалах” дээр дарж төхөөрөмждөө хадгална уу.', bkFail:'Нөөц бэлдэж чадсангүй', bkSaveFail:'Файл хадгалж чадсангүй. Өөр хөтөч эсвэл компьютер дээр оролдоно уу.', bkCount:'гишүүн', bkLast:'Сүүлд татсан', bkNever:'Одоогоор нөөц татаагүй байна.', bkOld:'7 хоногоос дээш болсон байна. Шинээр татна уу.', bkOk:'Нөөц файл бэлэн боллоо.', bkPriv:'Файлд гишүүдийн хувийн мэдээлэл байгаа. Бусдад бүү илгээгээрэй, найдвартай газар хадгална уу.', bkWork:'Нөөц бэлдэж байна…',
 cfTitle:'Имэйлээ шалгана уу', cfNote:'хаяг руу баталгаажуулах холбоос илгээлээ. Имэйлээ нээгээд холбоос дээр дарсны дараа энд нууц үгээрээ нэвтэрнэ. Inbox-д байхгүй бол Spam хавтсыг шалгана уу.', cfOld:'Хэрэв та өмнө нь бүртгүүлсэн бол имэйл очихгүй. Шууд нэвтэрч орно уу.', cfResend:'Дахин илгээх', cfResent:'Дахин илгээлээ.', lNotConf:'Имэйлээ баталгаажуулаагүй байна. Имэйл рүү очсон холбоос дээр дарна уу.',
 fgNote:'Бүртгэлтэй имэйлээ бичээд илгээнэ үү. Нууц үг шинэчлэх холбоос имэйлээр очно.', fgBtn:'Холбоос илгээх', fgSent:'Хэрэв энэ имэйл бүртгэлтэй бол холбоос илгээлээ. Имэйлээ шалгана уу (Spam хавтсыг ч мөн). Холбоос 1 цаг хүчинтэй.', fgWait:'Түр хүлээгээд дахин оролдоно уу.', npTitle:'Шинэ нууц үг', npNote:'Шинэ нууц үгээ хоёр удаа бичнэ үү.', npBtn:'Хадгалах', npOk:'Нууц үг шинэчлэгдлээ.', npBad:'Холбоос хүчингүй болсон байна. “Нууц үгээ мартсан уу?” дээр дарж дахин илгээнэ үү.', npCancel:'Болих',
 lForgot:'Нууц үгээ мартсан уу?', lPass:'Нууц үг', lBtn:'Нэвтрэх', lErr:'Имэйл эсвэл нууц үг буруу байна.', lTitle:'Имэйл, нууц үгээрээ нэвтэрнэ үү',
 fPass:'Нууц үг (дор хаяж 6 тэмдэгт)', fPass2:'Нууц үгээ давтах', errPass:'Нууц үг дор хаяж 6 тэмдэгт байх ёстой.', errPass2:'Хоёр нууц үг таарахгүй байна.',
 errTaken:'Энэ имэйл бүртгэлтэй байна. Нэвтэрч орно уу.', errConfirm:'Бүртгэл үүссэн ч имэйл баталгаажуулалт шаардаж байна. Багштайгаа холбогдоно уу.',
 errNet:'Холболт амжилтгүй боллоо. Интернэтээ шалгаад дахин оролдоно уу.', saveErr:'Хадгалагдсангүй. Дахин оролдоно уу.', loading:'Ачаалж байна…', retry:'Дахин оролдох',
 forgotReal:'Нууц үгээ мартсан бол багштайгаа холбогдоно уу.', su4:'Нууц үг үүсгэх', suInvite2:'Багш тань таныг бүртгээд урилгын код өгнө. Багшид өгсөн имэйлээрээ, тэр кодоор бүртгүүлнэ.',
 claimTitle:'Урилгын код', claimNote:'Бүртгэл тань гишүүнчлэлтэй холбогдоогүй байна. Багшаас авсан урилгын кодоо оруулна уу. Таны имэйл багшийн бүртгэсэн имэйлтэй ижил байх ёстой.', claimBtn:'Холбох', claimErr:'Код эсвэл имэйл таарахгүй байна. Багшаасаа шалгуулна уу.',
 pinSet:'Түргэн код тохируулах', pinOff:'Түргэн кодыг унтраах', pinNew:'Шинэ 4 оронтой код оруулна уу', pinAgain:'Кодоо давтан оруулна уу', pinSaved:'Түргэн код тохирлоо.', pinRemoved:'Түргэн код унтарлаа.', pinMismatch:'Хоёр код таарсангүй. Дахин эхэлнэ үү.',
 pinNote:'Түргэн код нь зөвхөн энэ утсан дээр app-ыг түгжинэ.', pinForgot:'Кодоо мартсан уу? Гараад нууц үгээр нэвтрэх', pinEnter:'Түргэн кодоо оруулна уу',
 noPack:'Энэ сарын багц бүртгэгдээгүй байна.', noTasks:'Багш энэ долоо хоногийн даалгавар оруулаагүй байна.', refresh:'Шинэчлэх', settings:'Тохиргоо',
 mOpen:'Нээх', mBack:'Гишүүд', mCodeNote:'Энэ кодыг гишүүндээ өөрөө дамжуулна. Гишүүн яг энэ имэйлээр бүртгүүлнэ.', mDel:'Урилгыг устгах', mDel2:'Устгахыг баталгаажуулах', mDeleted:'Урилга устлаа.',
 mOff:'Идэвхгүй болгох', mOn:'Идэвхтэй болгох', mFormer:'Хуучин гишүүд', mNone:'Одоогоор гишүүн алга. Дээрх товчоор эхний гишүүнээ нэмнэ үү.', mNoMonth:'Энэ сарын багц алга',
 bTasks:'Долоо хоногийн даалгавар', bAddW:'+ Дасгал', bAddC:'+ Кардио', bEdit:'Засах', bWeek:'Шинэ долоо хоног эхлүүлэх', bWeek2:'Баталгаажуулах: биелэлтийг тэглэх',
 bWeekNote:'Шинэ долоо хоног эхлүүлэхэд гишүүний энэ долоо хоногийн биелэлт тэглэгдэнэ. Оноо, түүх хэвээр үлдэнэ.', bWeekOk:'Шинэ долоо хоног эхэллээ.',
 bDays:'Багштай хичээлийн өдрүүд', bTime:'Хичээлийн цаг', bCardioMin:'Кардио, минут', bDone:'Болсон', bNoTasks:'Даалгавар алга. Доорх товчоор нэмнэ үү.', bSched:'Хичээлийн хуваарь',
 mOpenMs:'Биеийн хэмжээ', msTitle:'Биеийн хэмжээ', msDate:'Огноо', m_weight:'Жин', m_chest:'Цээж', m_waist:'Бүсэлхий', m_hip:'Ташаа', m_thigh:'Гуя', m_arm:'Бугалга', cmU:'см', kgU:'кг', msAdd:'Хэмжилт хадгалах', msSaved:'Хэмжилт хадгалагдлаа. Гишүүний нүүр хуудсанд харагдана.', msEmpty:'Дор хаяж нэг хэмжээ оруулна уу.', msNone:'Хэмжилт алга. Эхний хэмжилтээ дээрээс оруулна уу.', msHint:'Хоосон орхисон талбар хадгалагдахгүй. Ижил огноогоор дахин хадгалбал тэр өдрийн хэмжилт солигдоно.', msDel:'Устгах', msDel2:'Баталгаажуулах', msFirst:'Эхний хэмжилт бүртгэгдлээ. Дараагийн хэмжилтээс өөрчлөлт харагдана.', msPrivate:'Зөвхөн танд болон багшид тань харагдана.', msList:'Өмнөх хэмжилтүүд', mealT:'Хоолны зөвлөгөө', mealHint:'Энд бичсэн зөвлөгөө гишүүний нүүр хуудсанд харагдана.', dailyT:'Өнөөдөр', dWater:'Усаа уусан', dMeal:'Хоолоо дагасан', dOk:'Тэмдэглэгдлээ! +10 оноо',
 lb:'Уралдаан', lbOn:'Уралдаан зарлах', lbOff:'Уралдааныг дуусгах', lbName:'Уралдааны нэр (заавал биш)', lbNote:'Зарласан үед л гишүүдэд самбар харагдана. Бусдын нэр зөвхөн эхний үсгээр гарна.', lbLive:'Уралдаан явагдаж байна', lbOffNow:'Одоогоор уралдаан зарлагдаагүй.', lbYou:'та', lbEmpty:'Одоогоор оролцогч алга.', lbPrivacy:'Бусад гишүүдэд таны нэрийн эхний үсэг, биелэлт, оноо л харагдана. Жин, хэмжээ, хоол, төлбөр харагдахгүй.', lbStarted:'Уралдаан зарлагдлаа. Гишүүдэд самбар харагдана.', lbEnded:'Уралдаан дууслаа. Самбар гишүүдэд харагдахаа болилоо.', lbSee:'Самбар харах',
 incT:'Орлого', incPaid:'Төлөгдсөн', incDue:'Хүлээгдэж буй', incNone:'Энэ сард багц бүртгэгдээгүй.', incUnpaid:'Төлөөгүй', incNext:'Дараа сар', incNote:'Багцын саруудад тэмдэглэснээс тооцсон дүн.', streak1:'долоо хоног дараалан бүрэн биелүүлсэн',
 scT:'Ирэх 7 хоногийн хичээл', scNone:'Ирэх 7 хоногт товлосон хичээл алга. Гишүүний “Хөтөлбөр зохиох” хуудсанд хичээлийн өдрүүдийг сонгоно.', scToday:'Өнөөдөр', scLeaves:'Чөлөө авсан өдрүүд',
 slogan:'Өдөр бүр нэг алхам урагш',
 chat:'Чат', chatPh:'Зурвас бичих…', chatSend:'Илгээх', chatEmpty:'Одоогоор зурвас алга. Эхний зурвасаа бичээрэй.', chatNoteM:'Зурвасыг зөвхөн та болон багш тань харна.', chatNoteC:'Зурвасыг зөвхөн та болон энэ гишүүн харна.', chatCoach:'Багш',
 nOn:'Сануулга асаах', nOff:'Сануулга унтраах', nOk:'Сануулга асаалаа. Туршилтын мэдэгдэл илгээлээ.', nOkNoTest:'Сануулга асаалаа. Туршилтын мэдэгдэл илгээгдсэнгүй, дараа дахин оролдоно уу.', nOffOk:'Сануулга унтарлаа.', nDenied:'Мэдэгдэл хаалттай байна. Утасны тохиргооноос Kunaba-д мэдэгдэл зөвшөөрнө үү.', nNoSupport:'Энэ хөтөч мэдэгдэл дэмжихгүй байна. iPhone дээр эхлээд Kunaba-г нүүр дэлгэцэд нэмээд, тэндээс нээнэ үү.', nNotReady:'Сануулгын сервер бэлэн болоогүй байна. Багшдаа мэдэгдэнэ үү.', nHint:'Ус, хоол, хичээлийн сануулга энэ утсанд ирнэ. Шөнө 22:00-оос өглөө 08:00 хүртэл ирэхгүй.', mealTimes:'Хоолны цагууд (сануулга 30 минутын өмнө очно)', mealTime:'Хоолны цаг',
 ver:'Хувилбар', nHintCoach:'Гишүүн чат бичих, чөлөө хүсэх эсвэл чөлөөгөө цуцлахад энэ утсанд мэдэгдэл ирнэ. iPhone дээр аппыг нүүр дэлгэцэнд нэмсэн байх ёстой.', muBtn:'Олон өдөр зэрэг сонгох', muHint:'Календараас хэдэн ч өдөр дээр дарж сонгоно. Дахин дарвал сонголтоос хасна.', muNone:'Өдөр сонгоогүй байна. Календараас өдрүүдээ дарж сонгоно уу.', muSel:'өдөр сонгосон', muDone:'өдөрт тохирууллаа', muSkip:'өдөр алгаслаа (багштай хичээлгүй эсвэл дүүрсэн)', muDel:'Сонгосон өдрүүдийн багштай хичээлийг хасах', muClear:'Сонголтыг арилгах', plMin:'Хэдэн минут (кардио)', plMinShort:'Минут', plSetCoach:'Багштай хичээл тавих', plMinBad:'Минутыг 5-аас 180 хооронд оруулна уу.', lsOn:'Идэвхтэй', lsOff:'Идэвхгүй', lsOffNone:'Идэвхгүй гишүүн алга.', lsOffNote:'Идэвхгүй гишүүний мэдээлэл хадгалагдана. Нээгээд “Идэвхтэй болгох” дарвал буцаж идэвхтэй жагсаалтад орно.', lvReq:'Чөлөө хүссэн', lvNew:'Шинэ',  aftBtn:'Бэлтгэлийн дараа шууд хийх', aftTag:'бэлтгэлийн дараа шууд', aftNoSess:'Энэ өдөр багштай хичээл алга. Эхлээд багштай хичээлээ тавина уу.', aftHint:'Асаавал цаг сонгох шаардлагагүй. Багштай хичээл дуусмагц хийнэ.', pkFix:'Гараар засах', fastShort:'Өлөн үед', tkSet:'Өдөр, цаг товлох',  fastBtn:'Өлөн үед хийх кардио', fastTag:'өлөн үед', fastHint:'Асаавал гишүүнд “өлөн үед” гэж тодорч харагдана.', ctLabel:'Кардионы төрөл', ct_:'Аль нь ч болно', ct_tread:'Гүйлтийн зам', ct_stairs:'Шат', ct_ski:'Цана', ct_ellip:'Эллипс', ct_bike:'Дугуй', ct_row:'Сэлүүрт тренажёр', ct_rope:'Дээс', ct_walk:'Гадаа алхалт', ct_run:'Гадаа гүйлт', ct_swim:'Усанд сэлэлт', pkSetT:'Ашиглаж буй багцыг гараар тохируулах', pkMonth:'Аль сарын багц', pkSave:'Ашиглаж буй багц болгох', pkSetHint:'Сар, багц, төлбөрийн төлөвийг сонгоод товчийг дарна. Тэр сар бүртгэлгүй бол шинээр нэмэгдэнэ. Гараар зассан үлдэгдэл хэвээр үлдэнэ.', pkReg:'бүртгэлтэй', pkPaidQ:'Төлбөр төлсөн', nvT:'Удирдлага', nvTasks:'даалгавар', nvNoTasks:'Даалгавар оруулаагүй', nvPlanned:'энэ сард', nvOther:'бусад төлөвлөгөө', nvNoMeal:'Оруулаагүй', nvLastMs:'Сүүлийн хэмжилт', nvNoMs:'Хэмжилт алга', nvNew:'шинэ зурвас', nvMsgs:'зурвас', nvNoMsgs:'Зурвас алга', nvLog:'Өнөөдрийн хичээлийг тэмдэглэх', secPay:'Багц, төлбөр', secLeft:'Үлдсэн хичээлийг засах', secLeaves:'Чөлөө авсан өдрүүд', secHist:'Хичээлийн түүх', secBody:'Биеийн өөрчлөлт', secShow:'Нээх', secHide:'Хаах', secNone:'Одоогоор алга.', k_coach:'Багштай хичээл', k_solo:'Бие даасан дасгал', k_cardio:'Кардио', k_abs:'Хэвлийн дасгал', plType:'Төрөл', plAddAct:'Нэмэх', plDayPlan:'Энэ өдрийн төлөвлөгөө', plOther:'бусад', plMaxActs:'Нэг өдөрт багштай хичээлээс гадна 4 хүртэл зүйл нэмнэ.', plActDel:'Хасах', plCoachSet:'Багштай хичээл тавигдлаа.', plActAdded:'Нэмэгдлээ.', lgA:'Бие даасан, кардио, хэвлий', plLvAdd:'Чөлөө гэж тэмдэглэх', plLvDel:'Чөлөөг цуцлах', plLvOk:'Чөлөө тэмдэглэгдлээ.', plLvOff:'Чөлөө цуцлагдлаа.', plLvNote:'Багшийн тэмдэглэсэн чөлөөнд 24 цагийн болон сарын хязгаар үйлчлэхгүй.', pkActive:'Одоо ашиглаж буй багц', pkUse:'Энэ багцыг ашиглах', pkUsing:'Ашиглаж байна', pkPick:'Нэмэх сар', pkDel:'Хасах', pkDel2:'Баталгаажуулах', pkSet:'Ашиглаж буй багц солигдлоо.', pkDeleted:'Сар хасагдлаа.', pkNote:'Гишүүн өмнөх сарын багцаа дуусгаагүй бол тэр сарыг “ашиглаж буй” болгоно. Үлдсэн хичээл тэр багц эхэлснээс хойш орсон хичээлээр тооцогдоно. Өмнөх сарыг “Нэмэх сар”-аас сонгож нэмж болно.', pkFull:'12 хүртэл сар бүртгэнэ.', ctMembers:'Гишүүд', ctCal:'Хуваарь', ctMore:'Бусад', calTitle:'Хичээлийн хуваарь', calToday:'Өнөөдөр', calNone:'Энэ өдөр товлосон хичээл алга.', calSess:'хичээл', calLeaveN:'чөлөө', calDone:'Орсон', calLog:'Тэмдэглэх', calPlanned:'Товлосон', calPrevW:'Өмнөх 7 хоног', calNextW:'Дараа 7 хоног', calLeft:'үлдсэн', calTask:'Даалгавар', calWeekSum:'Энэ 7 хоногт', calGoToday:'Өнөөдөр рүү', calHint:'Гишүүн дээр дарвал хуудас нь нээгдэнэ. Хуваарийг гишүүний “Сарын хуваарь” хэсгээс тохируулна.', moreTitle:'Бусад', kcal:'ккал', kcToday:'Өнөөдөр шатаасан', kcAbout:'ойролцоогоор', kcNote:'Ойролцоо тооцоо: биеийн жин, сет, давталт, өргөсөн жин, кардиогийн минутаас тооцсон. Жин бүртгэгдээгүй бол 70 кг гэж авна. Бодит зарцуулалт хүн бүрд өөр.', kcParts:'дасгал', kcCardio:'кардио', meals:'Хоол', mlNext:'Дараагийн хоол', mlAte:'Идлээ', mlEaten:'Идсэн', mlToday:'Өнөөдөр идсэн', mlAllDone:'Өнөөдрийн бүх хоолоо идлээ! +10 оноо', mlEmptyM:'Багш хоолны зөвлөгөө оруулаагүй байна.', mlSee:'Хоолны цэс харах', mlInMin:'минутын дараа', mlInHour:'цагийн дараа', mlNow:'одоо', mlAllEaten:'Өнөөдрийн бүх хоолоо идсэн. Сайн байна!', mlCoachNote:'Багшийн зөвлөгөө', mlOpen:'Хоолны зөвлөгөө', mlTitle:'Хоолны зөвлөгөө', mlMeal:'Хоол', mlAdd:'+ Хоол нэмэх', mlDel:'Энэ хоолыг хасах', mlTime:'Идэх цаг (сануулга 30 минутын өмнө очно)', mlItems:'Хүнс', mlItem:'Хүнсний нэр', mlQty:'Хэмжээ', mlUnit:'Нэгж', mlState:'Жингийн төрөл', mlItAdd:'+ Хүнс нэмэх', mlItDel:'Хасах', mlNone:'Одоогоор хоол оруулаагүй. Доорх товчоор эхний хоолоо нэмнэ үү.', mlNoItems:'Хүнс алга.', mlNote:'Ерөнхий зөвлөгөө (чөлөөт бичвэр)', mlHint:'Талбараас гарахад өөрөө хадгалагдана. Гишүүний нүүр хуудсанд хүснэгтээр харагдана.', mlCount:'хоол', mlMax:'Хамгийн ихдээ 8 хоол, хоол бүрд 12 хүнс оруулна.',
 u_g:'г', u_mg:'мг', u_kg:'кг', u_ml:'мл', u_pc:'ш', u_cup:'аяга', u_tbsp:'хоолны халбага', u_tsp:'цайны халбага', s_none:'—', s_dry:'хуурай жин', s_cooked:'болсон жин', s_raw:'түүхий жин', thT:'Өнгө', thDark:'Хар', thLight:'Цагаан', thAuto:'Утасны тохиргоог дагах', thNote:'Сонгосон өнгө энэ утсанд хадгалагдана.', hSetsN:'сет', hVol:'нийт өргөсөн', hSetCol:'Сет', hKgCol:'Жин, кг', hRepCol:'Давталт', hCount:'хичээл', menu:'Цэс', menuT:'Тохиргоо', menuClose:'Цэсийг хаах', langNow:'Хэл: Монгол', langTo:'English болгох', mAcct:'Бүртгэл', mApp:'App', mNotif:'Сануулга', mLock:'Түгжээ', tkDate:'Хийх өдөр', tkTime:'Цаг', tkWhen:'Хийх өдөр, цаг (заавал биш)', tkList:'Товлосон даалгавар', lgK:'Бие даасан, кардио, даалгавар', tkClear:'Өдрийг арилгах', lfT:'Үлдсэн хичээлийг гараар засах', lfLabel:'Энэ сард үлдсэн хичээл', lfSave:'Хадгалах', lfSaved:'Үлдэгдэл шинэчлэгдлээ.', lfNote:'Гараар зассан', lfReset:'Засварыг арилгах', lfResetOk:'Гар засвар арилгагдлаа.', lfBad:'0-ээс 60 хүртэлх тоо оруулна уу.', lfHint:'Тооцооллоор гарсан үлдэгдэл буруу бол энд зөв тоог бичнэ. Дараа нь хичээл тэмдэглэх бүрд энэ тооноос хасагдана.', plOpen:'Сарын хуваарь', plTitle:'Хичээлийн сарын хуваарь', plHint:'Өдөр дээр дарж сонгоод, доор нь хичээл нэмэх, цагийг нь өөрчлөх, хасах боломжтой.', plPlanned:'Төлөвлөсөн', plOf:'багцаас', plNoPack:'энэ сард багц бүртгэгдээгүй', plAdd:'Энэ өдөр хичээл нэмэх', plDel:'Хичээлийг хасах', plTime:'Цаг', plNone:'Энэ өдөр хичээлгүй.', plHas:'Хичээлтэй', plPick:'Календараас өдөр сонгоно уу.', plFillT:'Давтагдах өдрүүдээр бөглөх', plFillHint:'Долоо хоногийн өдрүүд, цагаа сонгоод товчийг дарахад энэ сарын үлдсэн хоосон өдрүүдэд хичээл нэмэгдэнэ. Гараар тавьсан хичээл хөндөгдөхгүй.', plFill:'Энэ сарыг бөглөх', plFilled:'хичээл нэмэгдлээ.', plFillNone:'Нэмэх өдөр олдсонгүй. Долоо хоногийн өдрүүдээ сонгоно уу.', plClear:'Энэ сарын хуваарийг арилгах', plClear2:'Баталгаажуулах: арилгах', plCleared:'Энэ сарын үлдсэн хичээлүүд арилгагдлаа.', plPrev:'Өмнөх сар', plNext:'Дараа сар', plLeave:'Гишүүн энэ өдөр чөлөө авсан.', plSummary:'Энэ сард төлөвлөсөн хичээл', nTest:'Туршилтын мэдэгдэл илгээх', nTestOk:'Туршилтын мэдэгдэл илгээлээ. Хэдэн секундэд ирнэ.', nTestNo:'Илгээгдсэнгүй. Сануулгыг унтраагаад дахин асаана уу.',
 cTitle:'Миний гишүүд', finishErr:'Дасгал хадгалагдсангүй. Дахин оролдоно уу.'
});
Object.assign(T.en,{
 acOpen:'My details and password', acOpenCoach:'Change password', acT:'My details', acSave:'Save', acSaved:'Details saved.', acPwT:'Change password', acPwNote:'Type the new password twice. Use it the next time you log in.', acPwBtn:'Change password', acEmail:'Login email', acEmailNote:'To change the email, contact your coach.',
 nfT:'Which reminders to get', nf_train:'Sessions, workouts, cardio', nf_meal:'Meal times', nf_water:'Drinking water', nfOn:'on', nfOff:'off',
 inOpen:'Show the guide', inSkip:'Skip', inNext:'Next', inBack:'Back', inDone:'Start', inStep:'Step',
 in1T:'Welcome to Kunaba', in1B:'This app helps you train together with your coach. Here you can:', in1a:'See your weekly program and tasks', in1b:'Manage your session schedule and leave', in1c:'Get meal advice and reminders', in1d:'Chat with your coach',
 in2T:'Add the app to your home screen', in2B:'It then opens with one tap like any app, and reminders can reach you.', in2Done:'The app was opened from the home screen. This step is done.', in2Ios:'On iPhone (Safari):', in2Ios1:'Tap the Share button at the bottom (a square with an arrow up).', in2Ios2:'Choose “Add to Home Screen”.', in2Ios3:'Tap “Add”. Then open Kunaba from the home screen and log in.', in2And:'On Android (Chrome):', in2And1:'Tap the three dots in the top right corner.', in2And2:'Choose “Install app” or “Add to Home screen”.', in2Btn:'Install now', in2Pc:'On a computer an install icon appears at the right of the address bar. Adding it on your phone is more useful, though.',
 in3T:'Turn on reminders', in3B:'Your phone reminds you of session times, meal times and drinking water. No reminders between 22:00 and 08:00.', in3On:'Reminders are on.', in3Ios:'On iPhone reminders only work in the app opened from the home screen. Do the previous step, open it from there, then tap menu (☰) → “Turn on reminders”.', in3No:'This browser does not support reminders. Add the app to your phone\'s home screen and try there.', in3Later:'You can turn them on later from the menu (☰), and switch off each kind.',
 in4T:'How to use it', in4a:'“Home” shows today\'s tasks, your points and the next session.', in4b:'You earn points for every task. Finish the whole week for a bonus.', in4c:'On “Schedule” you see your sessions and ask for leave 24 hours ahead.', in4d:'“History” shows your workouts and progress charts.', in4e:'Any question? Write to your coach in “Chat”.',
 smT:'Workout finished!', smSub:'Well done', smVol:'total lifted', smSets:'sets', smEx:'exercises', smKcal:'kcal burned', smPts:'points earned', smRec:'New record', smWas:'was', smHome:'Back to home', smHist:'See in history', rcBadge:'record', rcT:'Personal records', rcNote:'Heaviest weight lifted for each exercise',
 hmWeek:'This week', hmTasksOf:'tasks', hmStreak:'weeks in a row', hmPts:'points', hmLvl:'level', hmLeft:'sessions left', hmToday:'Today\'s plan', hmNothing:'Nothing is booked for today.', hmFromList:'You can do any task from the list below.', hmNextSess:'Next session', hmOnLeave:'on leave', hmAllDone:'Every task this week is done. Well done!', hmDoneMark:'done', hmTaskToday:'Task for today',
 pgT:'Progress', pgBody:'Body measurements', pgLift:'Lifting weight', pgLiftNote:'Heaviest weight lifted in each session', pgEx:'Choose an exercise', pgNone:'A chart appears once there are at least two measurements, or one exercise logged twice.', pgNeed2:'This measure needs two or more entries.', pgFirst:'Start', pgNow:'Now', pgTap:'Tap a point to see the number.', secChart:'Progress charts',
 ovT:'Today at a glance', ovSess:'Sessions today', ovNoSess:'No coach sessions today.', ovNext:'Next', ovDoneN:'done', ovLeaveN:'on leave', ovPay:'Payment pending', ovEnd:'Package running out', ovLeft:'left', ovQuiet:'Gone quiet', ovDays:'days', ovNever:'never opened', ovAllGood:'Nothing needs attention. All good.', ovSee:'See schedule',
 pcT:'Packages', pcNote:'Set the number of sessions, the price and how many leaves a member may take per month. Changing a price keeps the price of months already registered.', pcN:'Sessions', pcPrice:'Price (₮)', pcLeaves:'Leaves per month', pcAdd:'+ Add package', pcDel:'Remove', pcSave:'Save packages', pcSaved:'Packages saved.', pcBadN:'Sessions must be between 1 and 60.', pcBadPrice:'Enter a valid price (0 to 100,000,000).', pcBadLeaves:'Leaves must be between 0 and 10.', pcDup:'Two packages cannot have the same number of sessions.', pcMax:'Up to 6 packages.', pcMin:'At least one package is needed.',
 bkT:'Data backup', bkNote:'Saves all members, programs, schedules, history, chat and payment records to one file on your device. Once a week is a good habit.', bkBtn:'Prepare backup', bkSave:'Save the file', bkReady:'The backup is ready. Now tap “Save the file” to keep it on your device.', bkFail:'Could not prepare the backup', bkSaveFail:'Could not save the file. Try another browser or a computer.', bkCount:'members', bkLast:'Last downloaded', bkNever:'No backup downloaded yet.', bkOld:'More than 7 days ago. Please download a new one.', bkOk:'Backup file is ready.', bkPriv:'The file holds members\' private data. Do not share it; keep it somewhere safe.', bkWork:'Preparing the backup…',
 cfTitle:'Check your email', cfNote:'— a confirmation link was sent to this address. Open the email and tap the link, then log in here with your password. If it is not in your inbox, check Spam.', cfOld:'If you signed up before, no email is sent. Just log in.', cfResend:'Send again', cfResent:'Sent again.', lNotConf:'Your email is not confirmed yet. Tap the link in the email we sent.',
 fgNote:'Enter your registered email. A link to set a new password will be sent to it.', fgBtn:'Send the link', fgSent:'If this email is registered, a link was sent. Check your inbox (and Spam). The link works for 1 hour.', fgWait:'Please wait a moment and try again.', npTitle:'New password', npNote:'Type your new password twice.', npBtn:'Save', npOk:'Password updated.', npBad:'This link is no longer valid. Tap “Forgot your password?” to send a new one.', npCancel:'Cancel',
 lForgot:'Forgot your password?', lPass:'Password', lBtn:'Log in', lErr:'Wrong email or password.', lTitle:'Log in with your email and password',
 fPass:'Password (at least 6 characters)', fPass2:'Repeat the password', errPass:'The password must have at least 6 characters.', errPass2:'The two passwords do not match.',
 errTaken:'This email is already registered. Please log in.', errConfirm:'The account was created but email confirmation is required. Contact your coach.',
 errNet:'Connection failed. Check your internet and try again.', saveErr:'Not saved. Please try again.', loading:'Loading…', retry:'Try again',
 forgotReal:'If you forgot your password, contact your coach.', su4:'Create a password', suInvite2:'Your coach registers you and gives you an invite code. Sign up with the email you gave your coach and that code.',
 claimTitle:'Invite code', claimNote:'Your account is not linked to a membership yet. Enter the invite code from your coach. Your email must match the one your coach registered.', claimBtn:'Link', claimErr:'The code or email does not match. Check with your coach.',
 pinSet:'Set a quick code', pinOff:'Turn off the quick code', pinNew:'Enter a new 4-digit code', pinAgain:'Enter the code again', pinSaved:'Quick code set.', pinRemoved:'Quick code turned off.', pinMismatch:'The codes did not match. Start again.',
 pinNote:'The quick code only locks the app on this phone.', pinForgot:'Forgot the code? Log out and use your password', pinEnter:'Enter your quick code',
 noPack:'No package is registered for this month.', noTasks:'Your coach has not added tasks for this week yet.', refresh:'Refresh', settings:'Settings',
 mOpen:'Open', mBack:'Members', mCodeNote:'Pass this code to your member yourself. They must sign up with exactly this email.', mDel:'Delete invite', mDel2:'Confirm delete', mDeleted:'Invite deleted.',
 mOff:'Make inactive', mOn:'Make active', mFormer:'Former members', mNone:'No members yet. Add your first member with the button above.', mNoMonth:'No package this month',
 bTasks:"This week's tasks", bAddW:'+ Workout', bAddC:'+ Cardio', bEdit:'Edit', bWeek:'Start a new week', bWeek2:'Confirm: reset completion',
 bWeekNote:"Starting a new week resets the member's completion for this week. Points and history stay.", bWeekOk:'New week started.',
 bDays:'Coach session days', bTime:'Session time', bCardioMin:'Cardio, minutes', bDone:'Done', bNoTasks:'No tasks. Add one with the buttons below.', bSched:'Session schedule',
 mOpenMs:'Body measurements', msTitle:'Body measurements', msDate:'Date', m_weight:'Weight', m_chest:'Chest', m_waist:'Waist', m_hip:'Hips', m_thigh:'Thigh', m_arm:'Arm', cmU:'cm', kgU:'kg', msAdd:'Save measurement', msSaved:"Measurement saved. It shows on the member's home.", msEmpty:'Enter at least one value.', msNone:'No measurements yet. Enter the first one above.', msHint:'Empty fields are not saved. Saving again with the same date replaces that day.', msDel:'Delete', msDel2:'Confirm', msFirst:'First measurement recorded. Changes show from the next one.', msPrivate:'Visible only to you and your coach.', msList:'Earlier measurements', mealT:'Meal advice', mealHint:"What you write here shows on the member's home.", dailyT:'Today', dWater:'Drank my water', dMeal:'Followed my meals', dOk:'Marked! +10 pts',
 lb:'Contest', lbOn:'Announce a contest', lbOff:'End the contest', lbName:'Contest name (optional)', lbNote:'Members see the board only while a contest is announced. Other names show as an initial only.', lbLive:'A contest is running', lbOffNow:'No contest is announced right now.', lbYou:'you', lbEmpty:'No participants yet.', lbPrivacy:'Other members see only your initial, completion and points. Weight, measurements, meals and payments are never shown.', lbStarted:'Contest announced. Members can see the board.', lbEnded:'Contest ended. Members no longer see the board.', lbSee:'View board',
 incT:'Income', incPaid:'Paid', incDue:'Pending', incNone:'No packages registered for this month.', incUnpaid:'Unpaid', incNext:'Next month', incNote:'Calculated from what you marked under package months.', streak1:'weeks fully completed in a row',
 scT:'Sessions in the next 7 days', scNone:'No sessions in the next 7 days. Pick session days on a member\'s “Build program” page.', scToday:'Today', scLeaves:'Days on leave',
 slogan:'One step forward, every day',
 chat:'Chat', chatPh:'Write a message…', chatSend:'Send', chatEmpty:'No messages yet. Write the first one.', chatNoteM:'Only you and your coach can see these messages.', chatNoteC:'Only you and this member can see these messages.', chatCoach:'Coach',
 nOn:'Turn on reminders', nOff:'Turn off reminders', nOk:'Reminders are on. A test notification was sent.', nOkNoTest:'Reminders are on. The test notification was not sent; try again later.', nOffOk:'Reminders are off.', nDenied:'Notifications are blocked. Allow notifications for Kunaba in your phone settings.', nNoSupport:'This browser does not support notifications. On iPhone, first add Kunaba to the Home Screen and open it from there.', nNotReady:'The reminder server is not ready yet. Tell your coach.', nHint:'Water, meal and session reminders arrive on this phone. None between 22:00 and 08:00.', mealTimes:'Meal times (the reminder arrives 30 minutes before)', mealTime:'Meal time',
 ver:'Version', nHintCoach:'This phone is notified when a member writes in chat, asks for leave or cancels one. On iPhone the app must be added to the home screen.', muBtn:'Select several days', muHint:'Tap any number of days on the calendar. Tap again to unselect.', muNone:'No days selected. Tap days on the calendar.', muSel:'days selected', muDone:'days set', muSkip:'days skipped (no coach session, or full)', muDel:'Remove the coach session from selected days', muClear:'Clear selection', plMin:'Minutes (cardio)', plMinShort:'Minutes', plSetCoach:'Set coach session', plMinBad:'Enter 5 to 180 minutes.', lsOn:'Active', lsOff:'Inactive', lsOffNone:'No inactive members.', lsOffNote:'An inactive member\'s data is kept. Open them and tap “Make active” to bring them back.', lvReq:'Leave requested', lvNew:'New', aftBtn:'Right after the session', aftTag:'right after the session', aftNoSess:'No coach session on this day. Set the coach session first.', aftHint:'When on, no time is needed. Done as soon as the coach session ends.', pkFix:'Fix by hand', fastShort:'Fasted', tkSet:'Set a day and time', fastBtn:'Fasted cardio', fastTag:'fasted', fastHint:'When on, the member sees it marked “fasted”.', ctLabel:'Cardio type', ct_:'Any', ct_tread:'Treadmill', ct_stairs:'Stairs', ct_ski:'Ski machine', ct_ellip:'Elliptical', ct_bike:'Bike', ct_row:'Rowing machine', ct_rope:'Jump rope', ct_walk:'Outdoor walk', ct_run:'Outdoor run', ct_swim:'Swimming', pkSetT:'Set the package in use by hand', pkMonth:'Which month\'s package', pkSave:'Make this the package in use', pkSetHint:'Pick the month, package and payment status, then press the button. If that month is not registered yet, it is added. A hand-corrected number of sessions left is kept.', pkReg:'registered', pkPaidQ:'Paid', nvT:'Manage', nvTasks:'tasks', nvNoTasks:'No tasks yet', nvPlanned:'this month', nvOther:'other plans', nvNoMeal:'Not set', nvLastMs:'Last measurement', nvNoMs:'No measurements', nvNew:'new messages', nvMsgs:'messages', nvNoMsgs:'No messages', nvLog:"Log today's session", secPay:'Package and payment', secLeft:'Correct sessions left', secLeaves:'Days on leave', secHist:'Session history', secBody:'Body changes', secShow:'Open', secHide:'Close', secNone:'Nothing yet.', k_coach:'Session with coach', k_solo:'Solo workout', k_cardio:'Cardio', k_abs:'Abs workout', plType:'Type', plAddAct:'Add', plDayPlan:'Plan for this day', plOther:'other', plMaxActs:'Besides the coach session, up to 4 items can be added to a day.', plActDel:'Remove', plCoachSet:'Coach session set.', plActAdded:'Added.', lgA:'Solo, cardio, abs', plLvAdd:'Mark as leave', plLvDel:'Cancel the leave', plLvOk:'Leave marked.', plLvOff:'Leave cancelled.', plLvNote:'A leave marked by the coach is not subject to the 24-hour rule or the monthly limit.', pkActive:'Package in use now', pkUse:'Use this package', pkUsing:'In use', pkPick:'Month to add', pkDel:'Remove', pkDel2:'Confirm', pkSet:'The package in use was changed.', pkDeleted:'Month removed.', pkNote:'If a member has not finished an earlier month\'s package, mark that month as “in use”. Sessions left are counted from the start of that package. An earlier month can be added from “Month to add”.', pkFull:'Up to 12 months can be registered.', ctMembers:'Members', ctCal:'Schedule', ctMore:'More', calTitle:'Session schedule', calToday:'Today', calNone:'No sessions planned for this day.', calSess:'sessions', calLeaveN:'on leave', calDone:'Attended', calLog:'Log', calPlanned:'Planned', calPrevW:'Previous week', calNextW:'Next week', calLeft:'left', calTask:'Task', calWeekSum:'This week', calGoToday:'Go to today', calHint:'Tap a member to open their page. Set the schedule under the member\'s “Monthly schedule”.', moreTitle:'More', kcal:'kcal', kcToday:'Burned today', kcAbout:'about', kcNote:'A rough estimate from body weight, sets, reps, load and cardio minutes. If no weight is recorded, 70 kg is used. Real energy use differs from person to person.', kcParts:'workout', kcCardio:'cardio', meals:'Meals', mlNext:'Next meal', mlAte:'I ate it', mlEaten:'Eaten', mlToday:'Eaten today', mlAllDone:'All of today\'s meals eaten! +10 pts', mlEmptyM:'Your coach has not added meal advice yet.', mlSee:'See the meal plan', mlInMin:'min from now', mlInHour:'h from now', mlNow:'now', mlAllEaten:'All of today\'s meals are eaten. Well done!', mlCoachNote:'Advice from your coach', mlOpen:'Meal advice', mlTitle:'Meal advice', mlMeal:'Meal', mlAdd:'+ Add a meal', mlDel:'Remove this meal', mlTime:'Time to eat (the reminder arrives 30 minutes before)', mlItems:'Foods', mlItem:'Food name', mlQty:'Amount', mlUnit:'Unit', mlState:'Weight type', mlItAdd:'+ Add a food', mlItDel:'Remove', mlNone:'No meals yet. Add the first one with the button below.', mlNoItems:'No foods.', mlNote:'General advice (free text)', mlHint:"Saved automatically when you leave a field. Shown as a table on the member's home.", mlCount:'meals', mlMax:'At most 8 meals, 12 foods per meal.',
 u_g:'g', u_mg:'mg', u_kg:'kg', u_ml:'ml', u_pc:'pcs', u_cup:'cup', u_tbsp:'tbsp', u_tsp:'tsp', s_none:'—', s_dry:'dry weight', s_cooked:'cooked weight', s_raw:'raw weight', thT:'Colours', thDark:'Dark', thLight:'Light', thAuto:'Follow the phone setting', thNote:'Your choice is saved on this phone.', hSetsN:'sets', hVol:'total lifted', hSetCol:'Set', hKgCol:'Weight, kg', hRepCol:'Reps', hCount:'sessions', menu:'Menu', menuT:'Settings', menuClose:'Close the menu', langNow:'Language: English', langTo:'Монгол болгох', mAcct:'Account', mApp:'App', mNotif:'Reminders', mLock:'Lock', tkDate:'Day', tkTime:'Time', tkWhen:'Day and time (optional)', tkList:'Scheduled tasks', lgK:'Solo, cardio, tasks', tkClear:'Clear the day', lfT:'Correct remaining sessions by hand', lfLabel:'Sessions left this month', lfSave:'Save', lfSaved:'Remaining sessions updated.', lfNote:'Corrected by hand', lfReset:'Remove the correction', lfResetOk:'Hand correction removed.', lfBad:'Enter a number from 0 to 60.', lfHint:'If the calculated number is wrong, write the right one here. Each session you log afterwards is subtracted from it.', plOpen:'Monthly schedule', plTitle:'Monthly session schedule', plHint:'Tap a day to select it, then add a session, change its time or remove it below.', plPlanned:'Planned', plOf:'of package', plNoPack:'no package registered for this month', plAdd:'Add a session on this day', plDel:'Remove the session', plTime:'Time', plNone:'No session on this day.', plHas:'Session', plPick:'Pick a day on the calendar.', plFillT:'Fill with repeating days', plFillHint:'Pick weekdays and a time, then press the button: sessions are added to the remaining empty days of this month. Sessions you set by hand are not touched.', plFill:'Fill this month', plFilled:'sessions added.', plFillNone:'No days to add. Pick the weekdays first.', plClear:"Clear this month's schedule", plClear2:'Confirm: clear', plCleared:"This month's remaining sessions were cleared.", plPrev:'Previous month', plNext:'Next month', plLeave:'The member is on leave this day.', plSummary:'Sessions planned this month', nTest:'Send a test notification', nTestOk:'Test notification sent. It arrives in a few seconds.', nTestNo:'Not sent. Turn reminders off and on again.',
 cTitle:'My members', finishErr:'Workout was not saved. Please try again.'
});

if(!window.supabase||!window.supabase.createClient){document.getElementById('app').innerHTML='<div class="scroll" style="align-items:center;justify-content:center;gap:16px;text-align:center"><b style="font-size:22px">Kunaba</b><div class="muted">Ачаалж чадсангүй. Интернэтээ шалгаад дахин оролдоно уу.<br>Could not load. Check your connection and try again.</div><button class="btn primary" onclick="location.reload()">Дахин ачаалах · Reload</button></div>';return;}
var urlHash='';try{urlHash=String(location.hash||'')+String(location.search||'');}catch(e){}
var recovering=/type=recovery/.test(urlHash), linkBad=/error_code=|error_description=/.test(urlHash), fgSent=false, confirmSent='';
var sb=window.supabase.createClient(CFG.url,CFG.key);
var lang='mn';try{var sl=localStorage.getItem('kunaba-lang');if(sl==='en'||sl==='mn')lang=sl;}catch(e){}
var app=document.getElementById('app'), toastEl=document.getElementById('toast'), toastTimer=null;
var phase='loading', user=null, role=null, me=null, C=null, cur=null;
var pkSel=0;
var confirmMonth=0, secOpen={pay:true,left:false,body:false,chart:false,leaves:false,hist:false};
var view='home', taskId=null, openCardio=null, coachPage='list', libCat='legs', editKey=null, addOpen=false, addErr='', su=null, forgot=false, confirmDel=false, confirmWeek=false, authErr='', claimErr='';
var msDelKey=null;
var entry='', pinErr=false, pinStage=null, pinFirst='';
var LIBX={custom:[],rename:{}}, draft=[], draftNote='';
var CONTEST={on:false,title:''}, board=null;
function normContest(x){x=x||{};return{on:x.on===true,title:typeof x.title==='string'?x.title.slice(0,40):''};}

// Each entry: key, Mongolian, English, equipment. Keys never change: saved programs and history refer to them.
var LIB={legs:[['squat','Штангтай суулт','Barbell squat','bb'],['fsquat','Урд суулт (штанг)','Front squat','bb'],['rdl','Румын становой','Romanian deadlift','bb'],['gmorning','Гүд морнинг (бөхийлт)','Good morning','bb'],['smsquat','Смит машин дээр суулт','Smith machine squat','sm'],['goblet','Гоблет суулт','Goblet squat','db'],['bulg','Болгар суулт','Bulgarian split squat','db'],['lunge','Урагш алхалт','Walking lunge','db'],['revlunge','Хойш алхалт','Reverse lunge','db'],['stepup','Тавцан дээр гишгэлт','Step-up','db'],['dbrdl','Гантельтай румын становой','Dumbbell Romanian deadlift','db'],['press','Хөлний пресс','Leg press','mc'],['hack','Хак суулт','Hack squat','mc'],['ext','Хөл тэнийлгэх','Leg extension','mc'],['curl','Хөл нугалах','Leg curl','mc'],['scurl','Суугаа хөл нугалах','Seated leg curl','mc'],['adduct','Хөл хумих (дотор гуя)','Hip adduction','mc'],['abduct','Хөл тэлэх (гадна гуя)','Hip abduction','mc'],['calf','Шилбэ өргөлт','Calf raise','mc'],['scalf','Суугаа шилбэ өргөлт','Seated calf raise','mc'],['bwsquat','Жингүй суулт','Bodyweight squat','bw'],['jsquat','Үсрэлттэй суулт','Jump squat','bw'],['wallsit','Хананд суулт','Wall sit','bw']],
 glutes:[['hipthrust','Хип траст (штанг)','Barbell hip thrust','bb'],['sumo','Сумо становой','Sumo deadlift','bb'],['sumosq','Сумо суулт (гантель)','Sumo squat','db'],['gmachine','Өгзөгний тренажёр','Glute machine','mc'],['kickback','Кабель дээр хөл хойш өргөх','Cable kickback','cb'],['pullthru','Кабель хөл завсраар татах','Cable pull-through','cb'],['gbridge','Өгзөгний гүүр','Glute bridge','bw'],['donkey','Дөрвөн хөллөж хөл хойш өргөх','Donkey kick','bw'],['firehyd','Дөрвөн хөллөж хөл хажуу тийш өргөх','Fire hydrant','bw'],['bandwalk','Резинтэй хажуу алхалт','Band lateral walk','ot']],
 chest:[['bench','Хэвтээ шахалт','Bench press','bb'],['incline','Налуу шахалт','Incline press','bb'],['decline','Уруу налуу шахалт','Decline press','bb'],['smbench','Смит машин дээр шахалт','Smith machine bench press','sm'],['dbbench','Гантельтай хэвтээ шахалт','Dumbbell bench press','db'],['dbincline','Гантельтай налуу шахалт','Incline dumbbell press','db'],['fly','Гантель дэлгэлт','Dumbbell fly','db'],['pullover','Гантель пуловер','Dumbbell pullover','db'],['chestpress','Цээжний шахалтын тренажёр','Chest press machine','mc'],['pecdeck','Пек-дек (эрвээхэй)','Pec deck','mc'],['crossover','Кроссовер','Cable crossover','cb'],['lowfly','Кабель доороос дэлгэлт','Low cable fly','cb'],['pushup','Суниалт','Push-up','bw'],['inpushup','Налуу суниалт','Incline push-up','bw'],['dips','Брус дээр шахалт','Dips','bw']],
 back:[['deadlift','Становой таталт','Deadlift','bb'],['bbrow','Штангтай бөхийж татах','Barbell row','bb'],['tbar','Т-гриф татлага','T-bar row','bb'],['dbrow','Гантельтай нэг гараар татах','One-arm dumbbell row','db'],['pulldown','Дээрээс татах','Lat pulldown','mc'],['cgpulldown','Нарийн бариултай дээрээс татах','Close-grip pulldown','mc'],['row','Суугаа татлага','Seated row','mc'],['mrow','Татлагын тренажёр','Machine row','mc'],['aspull','Туслахтай таталт','Assisted pull-up','mc'],['hyper','Гиперэкстензи','Back extension','mc'],['sapull','Шулуун гараар доош татах','Straight-arm pulldown','cb'],['pullup','Турник дээр таталт','Pull-up','bw'],['chinup','Урвуу бариултай таталт','Chin-up','bw'],['invrow','Хэвтээ таталт','Inverted row','bw']],
 shoulders:[['bbohp','Штангтай зогсоо шахалт','Overhead press','bb'],['uprow','Эрүү рүү татах','Upright row','bb'],['ohp','Мөрний шахалт','Shoulder press','db'],['arnold','Арнольд шахалт','Arnold press','db'],['lateral','Хажуу тийш өргөлт','Lateral raise','db'],['front','Урагш өргөлт','Front raise','db'],['reardelt','Арын дельта дэлгэлт','Rear delt fly','db'],['shrug','Мөр хавчих (шраг)','Shrug','db'],['mshoulder','Мөрний шахалтын тренажёр','Shoulder press machine','mc'],['revpec','Урвуу пек-дек','Reverse pec deck','mc'],['cblateral','Кабель хажуу өргөлт','Cable lateral raise','cb'],['facepull','Фэйс пулл','Face pull','cb']],
 arms:[['bbcurl','Штангтай бицепс','Barbell curl','bb'],['ezcurl','EZ грифтэй бицепс','EZ-bar curl','bb'],['skull','Хэвтээ трицепс (франц шахалт)','Skull crusher','bb'],['cgbench','Нарийн бариултай шахалт','Close-grip bench press','bb'],['bcurl','Бицепс нугалалт','Biceps curl','db'],['hammer','Алхан нугалалт','Hammer curl','db'],['conc','Төвлөрсөн бицепс','Concentration curl','db'],['triceps','Трицепс тэнийлгэлт','Triceps extension','db'],['ohtri','Толгой дээгүүр трицепс','Overhead triceps extension','db'],['tkick','Трицепс хойш тэнийлгэх','Triceps kickback','db'],['wcurl','Бугуй нугалалт','Wrist curl','db'],['preacher','Скоттын сандал дээр бицепс','Preacher curl','mc'],['cbcurl','Кабель бицепс','Cable curl','cb'],['pushdown','Кабель трицепс доош шахах','Triceps pushdown','cb'],['ropepd','Олсоор трицепс доош шахах','Rope pushdown','cb'],['bdips','Сандал дээр трицепс','Bench dips','bw']],
 abs:[['crunch','Хэвлийн таталт','Crunch','bw'],['situp','Өндийлт','Sit-up','bw'],['legraise','Хэвтээ хөл өргөлт','Lying leg raise','bw'],['hangraise','Унжиж хөл өргөх','Hanging leg raise','bw'],['plank','Планк','Plank','bw'],['sideplank','Хажуу планк','Side plank','bw'],['russian','Орос эргэлт','Russian twist','bw'],['bicycle','Дугуй хэвлий','Bicycle crunch','bw'],['mclimb','Уулчин','Mountain climber','bw'],['vup','V өндийлт','V-up','bw'],['deadbug','Дэд баг','Dead bug','bw'],['abmachine','Хэвлийн тренажёр','Ab machine','mc'],['cbcrunch','Кабель хэвлий','Cable crunch','cb'],['abwheel','Хэвлийн дугуй','Ab wheel','ot']],
 whole:[['clean','Штанг цээжинд авах','Power clean','bb'],['thruster','Трастер','Thruster','db'],['farmer','Фермерийн алхалт','Farmer walk','db'],['kbswing','Гирийн савлалт','Kettlebell swing','kb'],['tgu','Турк босолт','Turkish get-up','kb'],['burpee','Бөрпи','Burpee','bw'],['boxjump','Хайрцаг дээр үсрэх','Box jump','bw'],['jjack','Үсрэлт (жампинг жак)','Jumping jacks','bw'],['bropes','Олс савлах','Battle ropes','ot'],['slam','Бөмбөг газар цохих','Ball slam','ot'],['sled','Чарга түлхэх','Sled push','ot']]};
var EQS=['bb','sm','db','kb','mc','cb','bw','ot'], EQOF={};
var NAME={};Object.keys(LIB).forEach(function(c){LIB[c].forEach(function(x){NAME[x[0]]={mn:x[1],en:x[2]};EQOF[x[0]]=x[3];});});
function ink(paths){return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;width:1.25em;height:1.25em;vertical-align:-0.25em;flex:none">'+paths+'</svg>';}
var ICON={
 coach:ink('<path d="M6.500 7.500v9M3.500 10v4M17.500 7.500v9M20.500 10v4M6.500 12h11"/>'),
 solo:ink('<circle cx="12" cy="5" r="2.200"/><path d="M12 8.500V15M12 15l-3.500 6M12 15l3.500 6M6.500 11l5.500-1.500 5.500 1.500"/>'),
 cardio:ink('<path d="M2.500 12.500h4l2.200-5 3.300 10 2.500-6.500 1.500 1.500h5.500"/>'),
 abs:ink('<path d="M8.500 4h7a2 2 0 0 1 2 2v9.500a4.500 4.500 0 0 1-4.500 4.500h-2a4.500 4.500 0 0 1-4.500-4.500V6a2 2 0 0 1 2-2zM12 4v16M6.500 9.500h11M6.500 14.500h11"/>'),
 trophy:ink('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.500 20h7M10 17h4"/>')};
function iconLegend(){return ['coach','solo','cardio','abs'].map(function(k){return '<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px;white-space:nowrap">'+ICON[k]+t('lg_'+k)+'</span>';}).join('');}
// A round badge with the first letter of a name; the tint is picked from the name so each person keeps the same one.
function avatar(name,size){var n=String(name||'?').trim(), ch=(n.charAt(0)||'?').toUpperCase(), h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))%997;
 var tones=[['var(--green-bg)','var(--green)'],['var(--blue-bg)','var(--blue)'],['var(--gold-bg)','var(--gold)']], tn=tones[h%3], z=size||40;
 return '<span aria-hidden="true" style="flex:none;width:'+z+'px;height:'+z+'px;border-radius:50%;background:'+tn[0]+';color:'+tn[1]+';display:flex;align-items:center;justify-content:center;font-weight:800;font-size:'+Math.round(z*0.42)+'px">'+esc(ch)+'</span>';}
var FOCUS=['legs','chestArms','back','shoulders','full'];

function t(k){return T[lang][k];}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function toast(msg){toastEl.textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(function(){toastEl.textContent='';},3600);}
function nowYm(){var d=new Date();return d.getFullYear()*12+d.getMonth();}
function p2(n){return ('0'+n).slice(-2);}
function ymd(d){return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());}
// Packages the coach offers: sessions, price, leaves a member may take per month. Defaults match the original two.
var PACKS_DEF=[{n:12,price:1500000,leaves:2},{n:20,price:2500000,leaves:3}], PACKS=PACKS_DEF.slice(), packDraft=null;
function normPacks(a){var out=[], seen={};if(Array.isArray(a))a.forEach(function(x){var n=Math.round(Number(x&&x.n)), pr=Math.round(Number(x&&x.price)), lv=Math.round(Number(x&&x.leaves));if(n>=1&&n<=60&&!seen[n]&&pr>=0&&pr<=100000000&&lv>=0&&lv<=10&&out.length<6){seen[n]=1;out.push({n:n,price:pr,leaves:lv});}});
 return out.length?out.sort(function(x,y){return x.n-y.n;}):PACKS_DEF.map(function(x){return{n:x.n,price:x.price,leaves:x.leaves};});}
function packOf(n){return PACKS.filter(function(x){return x.n===n;})[0]||null;}
function packPrice(n){var p=packOf(n);return p?p.price:(n>=20?2500000:1500000);}
function rowPrice(x){return typeof x.price==='number'&&x.price>=0?x.price:packPrice(x.pack);}
function packLeaves(n){var p=packOf(n);return p?p.leaves:(n>=20?3:2);}
function okPack(v){var n=Math.round(Number(v));return n>=1&&n<=60?n:PACKS[0].n;}
function packOpts(sel){var list=PACKS.slice();if(sel&&!packOf(sel))list.push({n:sel,price:packPrice(sel),leaves:packLeaves(sel)});list.sort(function(x,y){return x.n-y.n;});if(!sel)sel=list[0].n;
 return list.map(function(x){return '<option value="'+x.n+'"'+(x.n===sel?' selected':'')+'>'+x.n+' '+t('sessions')+' · '+money(x.price)+'</option>';}).join('');}
function price(row){return money(rowPrice(row));}
function monthLabel(ym){var y=Math.floor(ym/12),m=ym%12;return lang==='mn'?y+' · '+(m+1)+'-р сар':T.en.months[m]+' '+y;}
function monthName(m){return lang==='mn'?(m+1)+'-р сар':T.en.months[m];}
function dayLabel(d){return t('wdf')[d.getDay()]+', '+(d.getMonth()+1)+'/'+d.getDate();}
function greet(){var h=new Date().getHours();return h>=5&&h<12?t('gm'):h>=12&&h<18?t('ga'):t('ge');}
function field(id,label,control){return '<label class="field" for="'+id+'">'+label+control+'</label>';}
function okEmail(e){return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);}
// Scoring: 1 point per assigned minute; going over earns a bonus capped at 20% of the assignment.
function cardioPoints(assigned,did){if(did>=assigned)return assigned+Math.min(did-assigned,Math.round(assigned*0.2));return did;}

async function q(p){var r=await p;if(r.error)throw r.error;return r.data;}
function errMsg(e){var m=String(e&&e.message||'');return /fetch|network|Failed/i.test(m)?t('errNet'):t('saveErr');}
var chain=Promise.resolve(), pending=0;
function run(fn){pending++;chain=chain.then(fn).catch(async function(e){if(window.console)console.error(e);toast(errMsg(e));try{await reload();}catch(e2){}render(true);}).then(function(){pending--;});return chain;}

/* ---------- data ---------- */
function normDates(o){var out={};if(o&&typeof o==='object')Object.keys(o).forEach(function(k){if(/^\d{4}-\d\d-\d\d$/.test(k)&&/^\d\d:\d\d$/.test(o[k]))out[k]=o[k];});return out;}
function normAdjust(o){var out={};if(o&&typeof o==='object')Object.keys(o).forEach(function(k){var v=Math.round(Number(o[k]));if(/^\d+$/.test(k)&&v&&Math.abs(v)<=60)out[k]=v;});return out;}
var UNITS=['g','mg','kg','ml','pc','cup','tbsp','tsp'], STATES=['','dry','cooked','raw'];
function normPlan(a){if(!Array.isArray(a))return [];return a.slice(0,8).map(function(m){m=m||{};return{t:/^\d\d:\d\d$/.test(m.t||'')?m.t:'',items:(Array.isArray(m.items)?m.items:[]).slice(0,12).map(function(x){x=x||{};var q=Number(x.q);return{n:String(x.n||'').slice(0,40),q:q>0&&q<100000?Math.round(q*10)/10:'',u:UNITS.indexOf(x.u)>=0?x.u:'g',s:STATES.indexOf(x.s)>=0?x.s:''};})};});}
var AKINDS=['solo','cardio','abs'];
// Cardio kinds with a rough MET value each (used only for the calorie estimate).
var CT={tread:7,stairs:8.8,ski:6.8,ellip:5,bike:6.8,row:7,rope:11,walk:4.3,run:8.3,swim:6};
function ctOk(v){return typeof v==='string'&&CT.hasOwnProperty(v)?v:'';}
function ctName(v){return ctOk(v)?t('ct_'+v):'';}
// " · Stairs · fasted" style suffix for anything that is cardio
function actTail(o){return cardioTail(o)+(o.after?' · '+t('aftTag'):'')+(o.min?' · '+o.min+' '+t('min'):'');}
function cardioTail(o){return (ctName(o.ct)?' · '+ctName(o.ct):'')+(o.fast?' · '+t('fastTag'):'');}
function ctSelect(attrs,val,id){return '<select'+(id?' id="'+id+'"':'')+' '+attrs+' aria-label="'+t('ctLabel')+'" style="height:48px;border-radius:12px;border:0;background:var(--raise);color:inherit;font-size:15px;padding:0 8px;min-width:0;width:100%">'+[''].concat(Object.keys(CT)).map(function(k){return '<option value="'+k+'"'+(k===ctOk(val)?' selected':'')+'>'+t('ct_'+k)+'</option>';}).join('')+'</select>';}
function normActs(o){var out={};if(o&&typeof o==='object')Object.keys(o).forEach(function(k){if(!/^\d{4}-\d\d-\d\d$/.test(k)||!Array.isArray(o[k]))return;var a=o[k].filter(function(x){return x&&AKINDS.indexOf(x.k)>=0&&/^\d\d:\d\d$/.test(x.tm||'');}).slice(0,4).map(function(x){var o={k:x.k,tm:x.tm};if(x.k==='cardio'&&ctOk(x.ct))o.ct=x.ct;if(x.k==='cardio'&&x.fast===true)o.fast=true;if(x.after===true)o.after=true;if(x.k==='cardio'&&x.min>=5&&x.min<=180)o.min=Math.round(x.min);return o;});if(a.length)out[k]=a.sort(function(x,y){return x.tm<y.tm?-1:1;});});return out;}
function normProg(d){d=d||{};var s=d.schedule||{};return{rev:d.rev||0,schedule:{days:Array.isArray(s.days)?s.days:[],time:/^\d\d:\d\d$/.test(s.time||'')?s.time:'19:00',manual:s.manual===true,dates:normDates(s.dates),acts:normActs(s.acts)},tasks:Array.isArray(d.tasks)?d.tasks:[],lastFull:d.lastFull||0,activeYm:Number(d.activeYm)>0?Math.round(Number(d.activeYm)):0,adjust:normAdjust(d.adjust),measures:Array.isArray(d.measures)?d.measures:[],meal:{text:(d.meal&&d.meal.text)||'',times:(d.meal&&Array.isArray(d.meal.times)?d.meal.times:[]).filter(function(x){return /^\d\d:\d\d$/.test(x);}).slice(0,3),plan:normPlan(d.meal&&d.meal.plan)}};}
function normPr(d){d=d||{};return{rev:d.rev||0,tasks:d.tasks||{},points:d.points||0,bonusRev:d.bonusRev||0,streak:d.streak>0?Math.floor(d.streak):0,profile:d.profile||{},daily:d.daily||{}};}
function mk(m){return{m:m,months:[],prog:normProg(),pr:normPr(),sessions:[],leaves:[],msgs:[]};}
var chatDraft='';
function fetchMsgs(c){return q(sb.from('messages').select('*').eq('member_id',c.m.id).order('created_at',{ascending:false}).limit(100)).then(function(r){return (r||[]).slice().reverse();});}
// Leave requests the coach has not looked at yet on this device. Opening the member marks them seen.
function lvSeenMap(){try{var o=JSON.parse(localStorage.getItem('kunaba-lvseen')||'{}');return o&&typeof o==='object'?o:{};}catch(e){return {};}}
function lvUpcoming(c){var td=today();return c.leaves.filter(function(d){return d>=td;}).sort();}
function lvNew(c){var m=lvSeenMap();return lvUpcoming(c).filter(function(d){return !m[c.m.id+'|'+d];});}
function lvMarkSeen(c){var m=lvSeenMap(), td=today(), o={};Object.keys(m).forEach(function(k){if(k.slice(-10)>=td)o[k]=1;});lvUpcoming(c).forEach(function(d){o[c.m.id+'|'+d]=1;});try{localStorage.setItem('kunaba-lvseen',JSON.stringify(o));}catch(e){}}
function unread(c){var coach=role==='coach';return c.msgs.filter(function(x){return !x.read&&x.from_coach!==coach;}).length;}
async function markRead(c){if(!unread(c))return;var coach=role==='coach';await q(sb.rpc('mark_read',{mid:c.m.id}));c.msgs.forEach(function(x){if(x.from_coach!==coach)x.read=true;});}
function sortMonths(c){c.months=c.months.filter(function(x){return x.ym>=nowYm()-6;}).sort(function(a,b){return a.ym-b.ym;});}
async function loadMember(){
 var m=await q(sb.from('members').select('*').eq('user_id',user.id).maybeSingle());
 if(!m)return null;
 var c=mk(m);
 var r=await Promise.all([
  q(sb.from('member_months').select('*').eq('member_id',m.id)),
  q(sb.from('programs').select('data').eq('member_id',m.id).maybeSingle()),
  q(sb.from('progress').select('data').eq('member_id',m.id).maybeSingle()),
  q(sb.from('sessions').select('*').eq('member_id',m.id).order('created_at',{ascending:false}).limit(200)),
  q(sb.from('leaves').select('session_day').eq('member_id',m.id)),
  q(sb.from('coach_library').select('*').eq('coach_id',m.coach_id).maybeSingle()),
  fetchMsgs(c)]);
 c.msgs=r[6]||[];
 c.months=r[0]||[];sortMonths(c);c.prog=normProg(r[1]&&r[1].data);c.pr=normPr(r[2]&&r[2].data);c.sessions=r[3]||[];
 c.leaves=(r[4]||[]).map(function(x){return x.session_day;});
 LIBX={custom:(r[5]&&r[5].custom)||[],rename:(r[5]&&r[5].rename)||{}};CONTEST=normContest(r[5]&&r[5].contest);PACKS=normPacks(r[5]&&r[5].packs);if(!CONTEST.on&&view==='board')view='home';
 return c;
}
async function loadCoach(){
 var r=await Promise.all([
  q(sb.from('members').select('*').order('created_at',{ascending:true})),
  q(sb.from('member_months').select('*')),
  q(sb.from('programs').select('member_id,data')),
  q(sb.from('progress').select('member_id,data,updated_at')),
  q(sb.from('sessions').select('*').order('created_at',{ascending:false}).limit(1000)),
  q(sb.from('leaves').select('member_id,session_day')),
  q(sb.from('coach_library').select('*').eq('coach_id',user.id).maybeSingle()),
  q(sb.from('messages').select('*').order('created_at',{ascending:false}).limit(800))]);
 var by={}, list=(r[0]||[]).filter(function(m){return m.coach_id===user.id;}).map(function(m){var c=mk(m);by[m.id]=c;return c;});
 (r[1]||[]).forEach(function(x){if(by[x.member_id])by[x.member_id].months.push(x);});
 (r[2]||[]).forEach(function(x){if(by[x.member_id])by[x.member_id].prog=normProg(x.data);});
 (r[3]||[]).forEach(function(x){if(by[x.member_id]){by[x.member_id].pr=normPr(x.data);by[x.member_id].prAt=x.updated_at||null;}});
 (r[4]||[]).forEach(function(x){if(by[x.member_id])by[x.member_id].sessions.push(x);});
 (r[5]||[]).forEach(function(x){if(by[x.member_id])by[x.member_id].leaves.push(x.session_day);});
 (r[7]||[]).slice().reverse().forEach(function(x){if(by[x.member_id])by[x.member_id].msgs.push(x);});
 list.forEach(sortMonths);
 LIBX={custom:(r[6]&&r[6].custom)||[],rename:(r[6]&&r[6].rename)||{}};CONTEST=normContest(r[6]&&r[6].contest);PACKS=normPacks(r[6]&&r[6].packs);
 var keep=cur&&cur.m.id;C={members:list};cur=keep&&by[keep]||null;if(!cur&&coachPage!=='list'&&coachPage!=='cal'&&coachPage!=='more')coachPage=coachHome;
}
async function reload(){if(role==='coach')await loadCoach();else if(role==='member'){var c=await loadMember();if(c){me=c;cur=c;await settleWeek(me);}}}
async function enter(fromBoot){
 phase='loading';render(false);
 try{
  var c=await q(sb.from('coaches').select('user_id').eq('user_id',user.id).maybeSingle());
  if(c){role='coach';cur=null;coachPage='list';await loadCoach();phase='app';await pushState();}
  else{me=await loadMember();
   // signed up with email confirmation: the invite code was kept on this device, link the membership now
   if(!me){var pp=pendingRec();if(pp&&pp.code){var pm=null;try{pm=await claim(pp.code);}catch(e2){}if(pm)me=await loadMember();}}
   if(me){role='member';cur=me;view='home';phase='app';await savePending();await settleWeek(me);await pushState();intro=introSeen()?null:0;}else{role=null;phase='claim';}}
 }catch(e){if(window.console)console.error(e);phase='error';}
 if(phase==='app'&&fromBoot&&pinRec())phase='lock';
 render(false);
}
async function boot(){
 try{var r=await sb.auth.getSession();if(r.data&&r.data.session){user=r.data.session.user;
   if(recovering){try{history.replaceState(null,'',location.pathname);}catch(e){}authErr='';phase='newpass';render(false);return;}
   await enter(true);return;}}catch(e){}
 if(recovering||linkBad){try{history.replaceState(null,'',location.pathname);}catch(e){}authErr=t('npBad');recovering=false;}
 phase='auth';render(false);
}

/* ---------- derived ---------- */
function tasks(c){return c.prog.tasks;}
function tstate(c,id){return c.pr.rev===c.prog.rev?(c.pr.tasks[id]||{}):{};}
function syncRev(c){if(c.pr.rev===c.prog.rev)return false;if(c.pr.rev&&c.pr.bonusRev!==c.pr.rev){if(c.prog.lastFull===c.pr.rev){c.pr.bonusRev=c.pr.rev;c.pr.points+=50;c.pr.streak=(c.pr.streak||0)+1;}else c.pr.streak=0;}c.pr.rev=c.prog.rev;c.pr.tasks={};return true;}
function wstate(c,id){syncRev(c);return c.pr.tasks[id]||(c.pr.tasks[id]={});}
function coachSess(c){return c.sessions.filter(function(s){return s.kind==='coach';});}
function isLed(k){return k.type==='w'&&!!k.hide;}
function sinceRev(c){return coachSess(c).filter(function(s){return new Date(s.created_at).getTime()>=c.prog.rev;}).length;}
function isDone(c,k){if(isLed(k))return tasks(c).filter(isLed).indexOf(k)<sinceRev(c);return !!tstate(c,k.id).done;}
function points(c){return c.pr.points+50*coachSess(c).length;}
function inMonth(ts){var d=new Date(ts),n=new Date();return d.getFullYear()===n.getFullYear()&&d.getMonth()===n.getMonth();}
// Sessions attended on the package in use: counted from the first day of that package's month.
function attended(c){var p=curMonth(c);if(!p)return coachSess(c).filter(function(s){return inMonth(s.created_at);}).length;var from=new Date(Math.floor(p.ym/12),p.ym%12,1).getTime();return coachSess(c).filter(function(s){return new Date(s.created_at).getTime()>=from;}).length;}
function leavesUsed(c){var p=ymd(new Date()).slice(0,7);return c.leaves.filter(function(d){return d.slice(0,7)===p;}).length;}
// Leave allowance follows the package of the month the session is in: 20 sessions -> 3, otherwise 2.
function leaveMax(c,ym){var mo=c.months.filter(function(x){return x.ym===ym;})[0];return mo?packLeaves(mo.pack):2;}
function leavesIn(c,pre){return c.leaves.filter(function(d){return d.slice(0,7)===pre;}).length;}
// The package a member is using: the one the coach marked, else this calendar month's, else the latest earlier month's.
// A package can run past its month when sessions were moved by leave, so it is not tied to the calendar.
function monthRow(c,ym){return c.months.filter(function(x){return x.ym===ym;})[0];}
function curMonth(c){var a=c.prog.activeYm&&monthRow(c,c.prog.activeYm);if(a)return a;var now=nowYm(), cur=monthRow(c,now);if(cur)return cur;var past=c.months.filter(function(x){return x.ym<now;});return past[past.length-1]||c.months[0];}
function leftBase(c){var p=curMonth(c);return p?p.pack-attended(c):null;}
function adjKey(c){var p=curMonth(c);return p?p.ym:nowYm();}
function leftOf(c){var b=leftBase(c);return b==null?null:b+(c.prog.adjust[adjKey(c)]||0);}
function pctOf(c){var ts=tasks(c);if(!ts.length)return 0;return Math.round(ts.filter(function(k){return isDone(c,k);}).length/ts.length*100);}
function nameOf(c){return (c.pr.profile&&c.pr.profile.name)||c.m.name;}
// A member's sessions: once the coach has used the monthly calendar (manual), only the dates set there count;
// before that, the old repeating-weekday pattern still applies.
function sessTime(c,d){var sc=c.prog.schedule;if(sc.manual)return sc.dates[ymd(d)]||null;return sc.days.indexOf(d.getDay())>=0?sc.time:null;}
function sessDate(d,tm){var a=tm.split(':');return new Date(d.getFullYear(),d.getMonth(),d.getDate(),+a[0],+a[1],0);}
function upcoming(c){var out=[],now=new Date();
 for(var i=0;i<45&&out.length<8;i++){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i),tm=sessTime(c,d);if(tm){var at=sessDate(d,tm);if(at>now)out.push(at);}}return out;}
function taskDate(k){if(!/^\d{4}-\d\d-\d\d$/.test(k.d||''))return null;var a=k.d.split('-');return new Date(+a[0],+a[1]-1,+a[2]);}
function taskWhen(k){var d=taskDate(k), tm=/^\d\d:\d\d$/.test(k.tm||'')?k.tm:'';return d?dayLabel(d)+(tm?' · '+tm:''):tm;}
function taskTitle(c,k){return k.type==='c'?t('cardio')+cardioTail(k)+' · '+k.min+' '+t('min'):t('workout')+' '+wNum(c,k)+' · '+(isLed(k)?t('withCoach'):t(k.focus));}
function hmOf(d){return p2(d.getHours())+':'+p2(d.getMinutes());}
function monthCount(c,ym){var y=Math.floor(ym/12),m=ym%12,dim=new Date(y,m+1,0).getDate(),n=0;for(var d=1;d<=dim;d++)if(sessTime(c,new Date(y,m,d)))n++;return n;}
function ensureManual(c){var sc=c.prog.schedule;if(sc.manual)return;var now=new Date();
 for(var i=0;i<62;i++){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);if(sc.days.indexOf(d.getDay())>=0)sc.dates[ymd(d)]=sc.time;}sc.manual=true;}
function pruneDates(c){var sc=c.prog.schedule,lim=new Date();lim.setDate(lim.getDate()-62);var cut=ymd(lim);Object.keys(sc.dates).forEach(function(k){if(k<cut)delete sc.dates[k];});Object.keys(sc.acts).forEach(function(k){if(k<cut)delete sc.acts[k];});}
// "Right after the session" entries follow that day's coach session time; with no session they fall back to their saved time.
function actsOn(c,key){var st=null;return (c.prog.schedule.acts[key]||[]).map(function(a){if(!a.after)return a;if(st===null)st=sessTime(c,keyDate(key))||'';var o={k:a.k,tm:st||a.tm};if(a.ct)o.ct=a.ct;if(a.fast)o.fast=true;if(a.min)o.min=a.min;if(st)o.after=true;return o;});}
// Everything planned ahead for a member, coach sessions and the other kinds, in time order.
function upcomingAll(c){var out=upcoming(c).map(function(d){return{at:d,k:'coach'};}), now=new Date(), lim=new Date(now.getFullYear(),now.getMonth(),now.getDate()+45);
 Object.keys(c.prog.schedule.acts).forEach(function(key){var d=keyDate(key);if(d>lim)return;actsOn(c,key).forEach(function(a){var at=sessDate(d,a.tm);if(a.after)at=new Date(at.getTime()+60000);if(at>now)out.push({at:at,k:a.k,ct:a.ct,fast:a.fast,after:a.after,min:a.min});});});
 return out.sort(function(a,b){return a.at-b.at;}).slice(0,12);}
function taskById(c,id){return tasks(c).filter(function(k){return k.id===id;})[0];}
function logOf(c,k,write){var s=write?wstate(c,k.id):tstate(c,k.id), src=s.log||{}, out={};
 k.ex.forEach(function(e){var old=src[e.k]||[],a=[];for(var j=0;j<e.sets;j++)a.push(old[j]&&(old[j].done||old.length===e.sets)?old[j]:{kg:e.kg,reps:e.reps,done:false});out[e.k]=a;});
 if(write)s.log=out;return out;}
function checkBonus(c){var ts=tasks(c);if(ts.length&&c.pr.bonusRev!==c.prog.rev&&ts.every(function(k){return isDone(c,k);})){c.pr.bonusRev=c.prog.rev;c.pr.points+=50;c.pr.streak=(c.pr.streak||0)+1;return true;}return false;}
function wNum(c,k){return tasks(c).filter(function(x){return x.type==='w';}).indexOf(k)+1;}

/* ---------- writes ---------- */
function saveProgress(c){checkBonus(c);return q(sb.from('progress').upsert({member_id:c.m.id,data:c.pr,updated_at:new Date().toISOString()}));}
function saveProg(c){return q(sb.from('programs').upsert({member_id:c.m.id,data:c.prog,updated_at:new Date().toISOString()}));}
function saveLib(){return q(sb.from('coach_library').upsert({coach_id:user.id,custom:LIBX.custom,rename:LIBX.rename,contest:CONTEST}));}
function pendingRec(){try{var p=JSON.parse(localStorage.getItem('kunaba-pending')||'null');return p&&user&&(p.uid===user.id||(p.email&&user.email&&p.email===String(user.email).toLowerCase()))?p:null;}catch(e){return null;}}
async function savePending(){var raw=null;try{raw=localStorage.getItem('kunaba-pending');}catch(e){}if(!raw||!me)return;
 try{var p=pendingRec();if(p){me.pr.profile=Object.assign({},me.pr.profile,p.profile);await saveProgress(me);}localStorage.removeItem('kunaba-pending');}catch(e){}}

async function settleWeek(c){if(!c.prog.rev)return;var a=syncRev(c), b=checkBonus(c);if(a||b){try{await saveProgress(c);}catch(e){}}}

/* ---------- quick code (device lock) ---------- */
function pinRec(){try{var o=JSON.parse(localStorage.getItem('kunaba-pin')||'null');return o&&user&&o.uid===user.id?o:null;}catch(e){return null;}}
async function pinHash(p){var subtle=window.crypto&&window.crypto.subtle;if(!subtle)return 'x'+p;var b=await subtle.digest('SHA-256',new TextEncoder().encode(user.id+':'+p));return Array.prototype.map.call(new Uint8Array(b),function(x){return p2(x.toString(16));}).join('');}
async function pinKey(k){
 pinErr=false;if(k==='del')entry=entry.slice(0,-1);else if(entry.length<4)entry+=k;
 if(entry.length===4){var e=entry;entry='';
  if(phase==='lock'){if(await pinHash(e)===pinRec().h)phase='app';else pinErr=true;}
  else if(pinStage==='new'){pinFirst=e;pinStage='again';}
  else if(pinStage==='again'){if(e===pinFirst){try{localStorage.setItem('kunaba-pin',JSON.stringify({uid:user.id,h:await pinHash(e)}));}catch(x){}pinStage=null;toast(t('pinSaved'));}else{pinStage=null;toast(t('pinMismatch'));}}}
 render(true);
}
function keypad(title,sub){
 var pins='';for(var i=0;i<4;i++)pins+='<i class="'+(i<entry.length?'on':'')+'"></i>';
 var keys='';['1','2','3','4','5','6','7','8','9'].forEach(function(k){keys+='<button data-key="'+k+'">'+k+'</button>';});
 keys+='<span></span><button data-key="0">0</button><button class="txt" data-key="del">'+t('del')+'</button>';
 return logo()+'<div style="text-align:center"><div>'+title+'</div><div class="muted">'+sub+'</div></div><div class="pins" role="img" aria-label="'+entry.length+' / 4">'+pins+'</div>'+
  (pinErr?'<div style="color:var(--gold);font-weight:600">'+t('wrongPin')+'</div>':'')+'<div class="keys">'+keys+'</div>';
}
// Logo mark "I": a solid K whose upper arm cuts upward.
var LOGO_MARK='<path d="M22 18h18v64H22z"/><path d="M44 50L64 18h20L58 56z"/><path d="M50 60l12-12 24 34H66z"/>';
function logo(){return '<div role="img" aria-label="Kunaba" style="width:76px;height:76px;border-radius:20px;background:var(--green);padding:14px;box-sizing:border-box"><svg viewBox="18 14 72 72" aria-hidden="true" style="display:block;width:100%;height:100%" fill="var(--on)">'+LOGO_MARK+'</svg></div><div style="font-size:24px;font-weight:800;letter-spacing:-.01em;margin-top:-6px">Kunaba</div>';}

/* ---------- library names ---------- */
function custom(k){return LIBX.custom.filter(function(c){return c.k===k;})[0];}
function exName(k){if(NAME[k]){var r=LIBX.rename[k];return esc(r?(lang==='en'?(r.en||NAME[k].en):(r.mn||NAME[k].mn)):NAME[k][lang]);}var u=custom(k);return u?esc(lang==='en'&&u.en?u.en:u.mn):esc(k);}
function libItems(cat){return LIB[cat].map(function(x){return x[0];}).concat(LIBX.custom.filter(function(c){return c.cat===cat;}).map(function(c){return c.k;}));}
function curNames(k){var c=custom(k);if(c)return{mn:c.mn,en:c.en||''};var r=LIBX.rename[k]||{};return{mn:r.mn||NAME[k].mn,en:r.en||NAME[k].en};}
function catBtns(){return '<div class="row" style="flex-wrap:wrap;gap:6px">'+Object.keys(LIB).map(function(c){return '<button class="btn" data-act="cat" data-c="'+c+'" aria-pressed="'+(c===libCat)+'" style="'+(c===libCat?'background:var(--text);color:var(--bg)':'')+'">'+t('cat_'+c)+'</button>';}).join('')+'</div>';}
function libGrid(list,act){var items=libItems(libCat), other=lang==='mn'?'en':'mn';
 var btn=function(k){var on=list.some(function(e){return e.k===k;}), n2=curNames(k)[other];return '<button data-act="'+act+'" data-k="'+esc(k)+'"'+(on?' disabled':'')+'>'+exName(k)+'<span class="small" style="display:block;font-weight:400;color:var(--muted)">'+(on?t('bAdded'):n2?esc(n2):'&nbsp;')+'</span></button>';};
 return EQS.concat(['mine']).map(function(q){var ks=items.filter(function(k){return q==='mine'?!NAME[k]:EQOF[k]===q;});return ks.length?'<div class="dr-h" style="margin:14px 0 6px">'+t('eq_'+q)+' · '+ks.length+'</div><div class="lib">'+ks.map(btn).join('')+'</div>':'';}).join('');}
function libAddForm(){
 var mine=LIBX.custom.filter(function(c){return c.cat===libCat;}).map(function(c){return '<div class="row" style="margin-top:6px"><span class="grow">'+exName(c.k)+'</span><button class="btn" type="button" data-act="xDel" data-k="'+esc(c.k)+'">'+t('xDel')+'</button></div>';}).join('');
 return '<form class="card" data-form="addEx" novalidate style="display:flex;flex-direction:column;gap:10px"><h2>'+t('xTitle')+'</h2><div class="muted small">“'+t('cat_'+libCat)+'” '+t('xIn')+'</div>'+
  field('x-mn',t('xMn'),'<input id="x-mn" type="text" maxlength="40" autocomplete="off">')+field('x-en',t('xEn'),'<input id="x-en" type="text" maxlength="40" autocomplete="off">')+
  '<button class="btn primary" type="submit">'+t('xAdd')+'</button>'+mine+'</form>';
}
function renameCard(){
 var rows=libItems(libCat).map(function(k){
  if(editKey===k){var n=curNames(k);return '<form data-form="rename" data-k="'+esc(k)+'" novalidate style="display:flex;flex-direction:column;gap:8px;margin-top:10px">'+
   field('r-mn',t('xMn'),'<input id="r-mn" type="text" maxlength="40" autocomplete="off" value="'+esc(n.mn)+'">')+field('r-en',t('xEn'),'<input id="r-en" type="text" maxlength="40" autocomplete="off" value="'+esc(n.en)+'">')+
   '<div class="row" style="flex-wrap:wrap"><button class="btn primary" type="submit">'+t('rSave')+'</button><button class="btn" type="button" data-act="rCancel">'+t('rCancel')+'</button>'+(LIBX.rename[k]?'<button class="btn" type="button" data-act="rReset" data-k="'+esc(k)+'">'+t('rReset')+'</button>':'')+'</div></form>';}
  return '<div class="row" style="margin-top:8px"><span class="grow">'+exName(k)+'</span><button class="btn" data-act="rEdit" data-k="'+esc(k)+'">'+t('rEdit')+'</button></div>';}).join('');
 return '<div class="card"><h2>'+t('rTitle')+' · '+t('cat_'+libCat)+'</h2>'+rows+'</div>';
}


/* ---------- body measurements ---------- */
var MF=['weight','chest','waist','hip','thigh','arm'];
function fmtDiff(v){var r=Math.round(v*10)/10;return (r>0?'+':r<0?'−':'')+Math.abs(r);}
function msLine(m){return MF.filter(function(f){return m[f]!=null;}).map(function(f){return t('m_'+f)+' '+m[f]+' '+(f==='weight'?t('kgU'):t('cmU'));}).join(' · ');}
function shortDate(d){var a=String(d).split('-');return a.length===3?(+a[1])+'/'+(+a[2]):esc(d);}
function bodyCard(c){
 var ms=c.prog.measures;if(!ms.length)return '';
 var a=ms[0], b=ms[ms.length-1];
 if(ms.length<2)return '<div class="card"><h2>'+t('body')+'</h2><div class="muted small num" style="margin-top:8px">'+shortDate(a.d)+' · '+msLine(a)+'</div><div class="muted small" style="margin-top:8px">'+t('msFirst')+'</div></div>';
 var diff=function(f){return a[f]!=null&&b[f]!=null?b[f]-a[f]:null;};
 var pos={arm:'left:0;top:66px',thigh:'left:0;top:160px',chest:'right:0;top:52px',waist:'right:0;top:92px',hip:'right:0;top:132px'};
 var tags=['arm','thigh','chest','waist','hip'].map(function(f){var d=diff(f);return d==null?'':'<span class="tag'+(d>0?' b':'')+'" style="'+pos[f]+'">'+t('m_'+f)+' '+fmtDiff(d)+' '+t('cmU')+'</span>';}).join('');
 var lost=diff('waist')<0||diff('hip')<0, w=diff('weight');
 return '<div class="card"><div class="row" style="justify-content:space-between"><h2>'+t('body')+'</h2>'+(w==null?'':'<span class="pill'+(w>0?' blue':'')+'">'+t('m_weight')+' '+fmtDiff(w)+' '+t('kgU')+'</span>')+'</div>'+
 '<div class="bodymap" style="margin-top:8px"><svg aria-hidden="true" width="126" height="300" viewBox="0 0 160 380">'+
 (lost?'<g style="fill:var(--green);stroke:var(--green)" fill-opacity=".5" stroke-width="1.2" stroke-dasharray="4 3"><path d="M80 104 L52 104 Q49 118 47 134 Q43 152 42 174 Q40 202 46 234 L54 290 L76 250 L80 196 Z"/><path transform="translate(160,0) scale(-1,1)" d="M80 104 L52 104 Q49 118 47 134 Q43 152 42 174 Q40 202 46 234 L54 290 L76 250 L80 196 Z"/></g>':'')+
 '<g style="fill:var(--card);stroke:var(--soft)" stroke-width="1.6" stroke-linejoin="round"><ellipse cx="80" cy="30" rx="17" ry="21"/><path d="M80 52 L73 52 L73 60 Q60 66 50 70 Q42 74 41 88 L32 130 Q29 150 26 175 Q25 186 30 188 Q34 186 35 176 L41 138 L50 104 L52 104 Q54 118 56 132 Q52 150 50 172 Q48 200 52 232 L56 290 Q56 320 58 350 L56 366 L70 366 L70 350 Q74 300 76 250 L80 196"/><path transform="translate(160,0) scale(-1,1)" d="M80 52 L73 52 L73 60 Q60 66 50 70 Q42 74 41 88 L32 130 Q29 150 26 175 Q25 186 30 188 Q34 186 35 176 L41 138 L50 104 L52 104 Q54 118 56 132 Q52 150 50 172 Q48 200 52 232 L56 290 Q56 320 58 350 L56 366 L70 366 L70 350 Q74 300 76 250 L80 196"/></g>'+
 (diff('arm')>0?'<g style="stroke:var(--blue)" stroke-width="5" stroke-linecap="round"><path d="M40 90 L32 130"/><path d="M120 90 L128 130"/></g>':'')+'</svg>'+tags+
 '</div><div class="muted small num">'+shortDate(a.d)+' → '+shortDate(b.d)+' · '+t('msPrivate')+'</div></div>';
}
function measureView(){
 var c=cur, ms=c.prog.measures;
 var inputs=MF.map(function(f){return '<label class="field" for="ms-'+f+'" style="flex:1 1 40%">'+t('m_'+f)+', '+(f==='weight'?t('kgU'):t('cmU'))+'<input id="ms-'+f+'" type="number" inputmode="decimal" min="0" step="0.1" style="width:100%"></label>';}).join('');
 var list=ms.slice().reverse().map(function(m){return '<div class="task"><div class="grow"><b class="num">'+esc(m.d)+'</b><div class="muted small num">'+msLine(m)+'</div></div><button class="btn'+(msDelKey===m.d?' gold':'')+'" data-act="msDel" data-d="'+esc(m.d)+'">'+(msDelKey===m.d?t('msDel2'):t('msDel'))+'</button></div>';}).join('');
 return '<div class="scroll"><div class="row"><button class="btn" data-act="mBackTo">'+t('backHome')+'</button><div class="grow"><div class="muted">'+esc(nameOf(c))+'</div><h1 style="font-size:20px">'+t('msTitle')+'</h1></div></div>'+
  '<form class="card" data-form="addMeasure" novalidate style="display:flex;flex-direction:column;gap:12px">'+field('ms-d',t('msDate'),'<input id="ms-d" type="date" value="'+ymd(new Date())+'" max="'+ymd(new Date())+'">')+
  '<div style="display:flex;flex-wrap:wrap;gap:10px">'+inputs+'</div><div class="muted small">'+t('msHint')+'</div><button class="btn primary" type="submit">'+t('msAdd')+'</button></form>'+
  bodyCard(c)+'<h2>'+t('msList')+' · '+ms.length+'</h2>'+(list||'<div class="card muted">'+t('msNone')+'</div>')+'</div>';
}
function today(){return ymd(new Date());}
function eatenOf(c){var d=c.pr.daily[today()];return d&&Array.isArray(d.eaten)?d.eaten:[];}
function mealMin(m){return m.t?(+m.t.slice(0,2))*60+(+m.t.slice(3,5)):null;}
// The next meal: the first one not yet eaten whose time has not passed by more than half an hour; otherwise the first not eaten.
function nextMeal(c){var plan=c.prog.meal.plan, ea=eatenOf(c), n=new Date(), now=n.getHours()*60+n.getMinutes(), first=-1;
 for(var i=0;i<plan.length;i++){if(ea[i])continue;if(first<0)first=i;var mm=mealMin(plan[i]);if(mm!=null&&mm>=now-30)return i;}return first;}
function mealWhen(m){var mm=mealMin(m);if(mm==null)return '';var n=new Date(), diff=mm-(n.getHours()*60+n.getMinutes());
 if(diff<=0)return diff>-30?t('mlNow'):'';return diff<60?diff+' '+t('mlInMin'):(Math.round(diff/6)/10)+' '+t('mlInHour');}
function foodRows(m){var its=m.items.filter(function(x){return x.n;});
 return its.map(function(x){return '<div class="row" style="padding:10px 0;border-top:1px solid var(--raise);align-items:flex-start"><span class="grow" style="font-size:16px;font-weight:600">'+esc(x.n)+'</span><span style="text-align:right;flex:none"><b class="num" style="font-size:16px;color:var(--green)">'+(x.q!==''?x.q+' '+t('u_'+x.u):'')+'</b>'+(x.s?'<span class="muted small" style="display:block">'+t('s_'+x.s)+'</span>':'')+'</span></div>';}).join('');}
function dailyCard(c){
 var d=c.pr.daily[today()]||{}, plan=c.prog.meal.plan;
 var b=function(k,label){return '<button class="btn'+(d[k]?' primary':'')+'" data-act="daily" data-k="'+k+'"'+(d[k]?' disabled':'')+' style="flex:1">'+(d[k]?'✓ ':'')+label+(d[k]?'':' · +10')+'</button>';};
 return '<div class="card"><h2>'+t('dailyT')+'</h2><div class="row" style="margin-top:10px">'+b('water',t('dWater'))+(plan.length?'':b('meal',t('dMeal')))+'</div></div>';
}
function nextMealCard(c){
 var plan=c.prog.meal.plan;if(!plan.length)return c.prog.meal.text?'<button class="card row" data-act="go" data-v="meals" style="text-align:left;width:100%"><span class="grow"><b>'+t('mealT')+'</b></span><b style="color:var(--green)">'+t('mlSee')+'</b></button>':'';
 var i=nextMeal(c), ea=eatenOf(c).filter(Boolean).length;
 if(i<0)return '<button class="card row" data-act="go" data-v="meals" style="text-align:left;width:100%;background:var(--green-bg)"><span class="grow"><b>'+t('mlAllEaten')+'</b><span class="muted small num" style="display:block">'+ea+' / '+plan.length+'</span></span></button>';
 var m=plan[i], names=m.items.filter(function(x){return x.n;}).map(function(x){return esc(x.n)+(x.q!==''?' '+x.q+' '+t('u_'+x.u):'');}).join(', ');
 return '<button class="card" data-act="go" data-v="meals" style="text-align:left;width:100%"><span class="row"><span class="grow"><span class="muted small" style="display:block">'+t('mlNext')+' · '+ea+' / '+plan.length+'</span><b>'+t('mlMeal')+' '+(i+1)+(m.t?' · '+m.t:'')+'</b></span><b class="small" style="color:var(--green)">'+mealWhen(m)+'</b></span>'+(names?'<span class="small" style="display:block;margin-top:6px;color:var(--soft)">'+names+'</span>':'')+'</button>';
}
function mealsView(){
 var c=me, plan=c.prog.meal.plan, txt=c.prog.meal.text, ea=eatenOf(c), done=ea.filter(Boolean).length, nx=nextMeal(c);
 var cards=plan.map(function(m,i){var on=!!ea[i], isNext=i===nx, when=mealWhen(m);
  return '<div class="card" style="'+(isNext?'outline:2px solid var(--green)':on?'opacity:.72':'')+'"><div class="row"><div class="grow">'+(isNext?'<div class="small" style="color:var(--green);font-weight:700">'+t('mlNext')+(when?' · '+when:'')+'</div>':'')+'<h2>'+t('mlMeal')+' '+(i+1)+'</h2></div>'+(m.t?'<span class="pill'+(on?'':' gold')+' num">'+m.t+'</span>':'')+'</div>'+
   '<div style="margin-top:10px">'+(foodRows(m)||'<div class="muted small">'+t('mlNoItems')+'</div>')+'</div>'+
   '<button class="btn'+(on?'':' primary')+' wide" data-act="ate" data-i="'+i+'" aria-pressed="'+on+'" style="margin-top:12px">'+(on?'✓ '+t('mlEaten'):t('mlAte'))+'</button></div>';}).join('');
 return '<div class="scroll"><h1>'+t('mealT')+'</h1>'+
  (plan.length?'<div><div class="row" style="justify-content:space-between"><span class="muted">'+t('mlToday')+'</span><b class="num" style="color:var(--green)">'+done+' / '+plan.length+'</b></div><div class="bar" style="margin-top:8px"><i style="width:'+Math.round(done/plan.length*100)+'%"></i></div></div>':'')+
  cards+(txt?'<div class="card"><h2>'+t('mlCoachNote')+'</h2><div style="white-space:pre-wrap;color:var(--soft);font-size:15px;margin-top:8px">'+esc(txt)+'</div></div>':'')+
  (!plan.length&&!txt?'<div class="card muted">'+t('mlEmptyM')+'</div>':'')+'</div>'+tabs();
}
function amountOf(x){return (x.q!==''?x.q+' '+t('u_'+x.u):'')+(x.s?(x.q!==''?' · ':'')+t('s_'+x.s):'');}
function mealCard(c){
 var plan=c.prog.meal.plan, txt=c.prog.meal.text;if(!plan.length&&!txt)return '';
 var meals=plan.map(function(m,i){var its=m.items.filter(function(x){return x.n;});
  return '<div class="hx"><div class="hx-h"><span style="color:var(--green)">'+t('mlMeal')+' '+(i+1)+'</span><span class="muted small num">'+(m.t||'')+'</span></div>'+
   (its.length?'<table><tbody>'+its.map(function(x){return '<tr><th scope="row" style="text-align:left;padding-left:12px;width:auto;color:var(--text);font-weight:600">'+esc(x.n)+'</th><td style="text-align:right;padding-right:12px;white-space:nowrap">'+amountOf(x)+'</td></tr>';}).join('')+'</tbody></table>':'')+'</div>';}).join('');
 return '<div class="card"><h2>'+t('mealT')+'</h2>'+meals+(txt?'<div style="white-space:pre-wrap;color:var(--soft);font-size:14px;margin-top:12px">'+esc(txt)+'</div>':'')+'</div>';
}
function mealView(){
 var c=cur, plan=c.prog.meal.plan;
 var sel=function(mi,ii,f,list,pre,val,label){return '<select aria-label="'+label+'" data-ml="'+mi+'" data-it="'+ii+'" data-f="'+f+'" style="height:48px;border-radius:12px;border:0;background:var(--raise);color:inherit;font-size:15px;padding:0 8px;min-width:0;flex:1">'+list.map(function(v){return '<option value="'+v+'"'+(v===val?' selected':'')+'>'+t(pre+(v||'none'))+'</option>';}).join('')+'</select>';};
 var cards=plan.map(function(m,mi){
  var rows=m.items.map(function(x,ii){return '<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--raise)"><div class="row"><input type="text" maxlength="40" autocomplete="off" aria-label="'+t('mlItem')+'" placeholder="'+t('mlItem')+'" data-ml="'+mi+'" data-it="'+ii+'" data-f="n" value="'+esc(x.n)+'" style="flex:1;min-width:0;height:48px;border-radius:12px;border:0;background:var(--raise);padding:0 12px;font-size:16px"><button class="btn" data-act="itDel" data-m="'+mi+'" data-i="'+ii+'" aria-label="'+t('mlItDel')+'">−</button></div>'+
   '<div class="row" style="margin-top:8px"><input type="number" inputmode="decimal" min="0" step="0.1" aria-label="'+t('mlQty')+'" placeholder="'+t('mlQty')+'" data-ml="'+mi+'" data-it="'+ii+'" data-f="q" value="'+x.q+'" style="width:84px">'+sel(mi,ii,'u',UNITS,'u_',x.u,t('mlUnit'))+sel(mi,ii,'s',STATES,'s_',x.s,t('mlState'))+'</div></div>';}).join('');
  return '<div class="card"><div class="row"><h2 class="grow">'+t('mlMeal')+' '+(mi+1)+'</h2><button class="btn" data-act="mlDel" data-m="'+mi+'">'+t('mlDel')+'</button></div>'+
   '<div style="margin-top:10px">'+field('ml-t-'+mi,t('mlTime'),'<input id="ml-t-'+mi+'" type="time" data-mlt="'+mi+'" value="'+m.t+'">')+'</div>'+(rows||'<div class="muted small" style="margin-top:10px">'+t('mlNoItems')+'</div>')+
   '<button class="btn" data-act="itAdd" data-m="'+mi+'" style="margin-top:12px"'+(m.items.length>=12?' disabled':'')+'>'+t('mlItAdd')+'</button></div>';}).join('');
 return '<div class="scroll"><div class="row"><button class="btn" data-act="mBackTo">'+t('backHome')+'</button><div class="grow"><div class="muted">'+esc(nameOf(c))+'</div><h1 style="font-size:20px">'+t('mlTitle')+'</h1></div></div><div class="muted small">'+t('mlHint')+'</div>'+
  (cards||'<div class="card muted">'+t('mlNone')+'</div>')+'<button class="btn primary wide" data-act="mlAdd"'+(plan.length>=8?' disabled':'')+'>'+t('mlAdd')+'</button><div class="muted small">'+t('mlMax')+'</div>'+
  '<div class="card">'+field('b-meal',t('mlNote'),'<textarea id="b-meal" maxlength="1000" style="min-height:100px">'+esc(c.prog.meal.text)+'</textarea>')+'</div></div>';
}
function syncMealTimes(c){var seen={};c.prog.meal.times=c.prog.meal.plan.map(function(m){return m.t;}).filter(function(x){if(!x||seen[x])return false;seen[x]=1;return true;}).sort().slice(0,3);}

/* ---------- auth views ---------- */
function langBtn(){return '<button class="btn" data-act="lang">'+t('lang')+'</button>';}
function errLine(m){return m?'<div style="color:var(--gold);font-weight:600" role="alert">'+m+'</div>':'';}
function loginView(){
 return '<form class="scroll" data-form="login" novalidate style="gap:14px;padding-top:28px"><div class="row" style="justify-content:flex-end">'+langBtn()+'</div>'+
  '<div style="display:flex;flex-direction:column;align-items:center;gap:18px">'+logo()+'<div style="color:var(--soft);font-size:15px;font-weight:600;text-align:center">'+t('slogan')+'</div></div>'+
  (confirmSent?'<div class="card" style="outline:1px solid var(--green);display:flex;flex-direction:column;gap:8px" role="status"><b>'+t('cfTitle')+'</b><div><b class="num">'+esc(confirmSent)+'</b> '+t('cfNote')+'</div><div class="muted small">'+t('cfOld')+'</div><button class="btn" type="button" data-act="cfResend">'+t('cfResend')+'</button></div>':'')+
  field('li-email',t('email'),'<input id="li-email" type="email" inputmode="email" autocomplete="username" value="'+esc(confirmSent)+'">')+
  field('li-pass',t('lPass'),'<input id="li-pass" type="password" autocomplete="current-password">')+
  errLine(authErr)+'<button class="btn primary wide" type="submit">'+t('lBtn')+'</button>'+
  '<button class="link" type="button" data-act="forgot" aria-expanded="'+forgot+'">'+t('lForgot')+'</button>'+(forgot?'<div class="card" style="display:flex;flex-direction:column;gap:10px">'+(fgSent?'<div style="font-weight:600" role="status">'+t('fgSent')+'</div>':'<div class="muted">'+t('fgNote')+'</div>'+field('fg-email',t('email'),'<input id="fg-email" type="email" inputmode="email" autocomplete="username">')+'<button class="btn primary" type="button" data-act="fgSend">'+t('fgBtn')+'</button>')+'</div>':'')+
  '<button class="link" type="button" data-act="signup">'+t('newUser')+'</button><div class="muted small num" style="text-align:center">'+t('ver')+' '+VERSION+'</div></form>';
}
/* ---------- first-run guide for members ---------- */
var intro=null, installEvt=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();installEvt=e;});
function isStandalone(){try{return (window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||window.navigator.standalone===true;}catch(e){return false;}}
function isIos(){return /iPhone|iPad|iPod/i.test(navigator.userAgent||'');}
function isAndroid(){return /Android/i.test(navigator.userAgent||'');}
function introKey(){return 'kunaba-intro-'+(user&&user.id||'');}
function introSeen(){try{return !!localStorage.getItem(introKey());}catch(e){return true;}}
function introDone(){try{localStorage.setItem(introKey(),new Date().toISOString());}catch(e){}intro=null;}
function introView(){
 var n=4, i=intro, li=function(a){return '<div class="row" style="align-items:flex-start;gap:10px;margin-top:10px"><span aria-hidden="true" style="flex:none;width:8px;height:8px;margin-top:7px;border-radius:50%;background:var(--green)"></span><span class="grow">'+a+'</span></div>';};
 var num=function(k,a){return '<div class="row" style="align-items:flex-start;gap:10px;margin-top:10px"><b class="num" style="flex:none;width:24px;height:24px;border-radius:50%;background:var(--raise);display:flex;align-items:center;justify-content:center;font-size:13px">'+k+'</b><span class="grow">'+a+'</span></div>';};
 var ok=function(a){return '<div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:var(--green-bg);color:var(--green);font-weight:700">✓ '+a+'</div>';};
 var body='';
 if(i===0)body='<h1>'+t('in1T')+(me?', '+esc(nameOf(me)):'')+'</h1><div class="muted" style="margin-top:8px">'+t('in1B')+'</div>'+li(t('in1a'))+li(t('in1b'))+li(t('in1c'))+li(t('in1d'));
 else if(i===1){body='<h1>'+t('in2T')+'</h1><div class="muted" style="margin-top:8px">'+t('in2B')+'</div>';
  if(isStandalone())body+=ok(t('in2Done'));
  else{if(installEvt)body+='<button class="btn primary wide" data-act="inInstall" style="margin-top:14px">'+t('in2Btn')+'</button>';
   if(isIos()||!isAndroid())body+='<div class="dr-h" style="margin:16px 0 0">'+t('in2Ios')+'</div>'+num(1,t('in2Ios1'))+num(2,t('in2Ios2'))+num(3,t('in2Ios3'));
   if(isAndroid()||!isIos())body+='<div class="dr-h" style="margin:16px 0 0">'+t('in2And')+'</div>'+num(1,t('in2And1'))+num(2,t('in2And2'));
   if(!isIos()&&!isAndroid())body+='<div class="muted small" style="margin-top:14px">'+t('in2Pc')+'</div>';}}
 else if(i===2){body='<h1>'+t('in3T')+'</h1><div class="muted" style="margin-top:8px">'+t('in3B')+'</div>';
  if(pushOn)body+=ok(t('in3On'));
  else if(isIos()&&!isStandalone())body+='<div class="card" style="margin-top:12px">'+t('in3Ios')+'</div>';
  else if(!pushSupported())body+='<div class="card" style="margin-top:12px">'+t('in3No')+'</div>';
  else body+='<button class="btn primary wide" data-act="inPush" style="margin-top:14px">'+t('nOn')+'</button>';
  body+='<div class="muted small" style="margin-top:12px">'+t('in3Later')+'</div>';}
 else body='<h1>'+t('in4T')+'</h1>'+li(t('in4a'))+li(t('in4b'))+li(t('in4c'))+li(t('in4d'))+li(t('in4e'));
 var dots='';for(var k=0;k<n;k++)dots+='<span aria-hidden="true" style="width:'+(k===i?22:8)+'px;height:8px;border-radius:4px;background:'+(k===i?'var(--green)':'var(--raise)')+'"></span>';
 return '<div class="scroll" style="padding-top:20px"><div class="row"><div class="grow muted small num">'+t('inStep')+' '+(i+1)+' / '+n+'</div>'+(i<n-1?'<button class="link" data-act="inSkip">'+t('inSkip')+'</button>':'')+'</div>'+
  '<div class="card" style="margin-top:6px">'+body+'</div><div style="flex:1 1 0"></div><div class="row" style="justify-content:center;gap:6px">'+dots+'</div>'+
  '<div class="row" style="margin-top:6px">'+(i>0?'<button class="btn" data-act="inBack">'+t('inBack')+'</button>':'')+'<button class="btn primary grow" data-act="'+(i<n-1?'inNext':'inSkip')+'">'+(i<n-1?t('inNext'):t('inDone'))+'</button></div></div>';
}
var acct=false, acctErr='';
function notifOn(c,k){var n=c&&c.pr.profile&&c.pr.profile.notif;return !(n&&n[k]===false);}
function accountView(){
 var pf=me&&role==='member'?(me.pr.profile||{}):null;
 return '<div class="scroll"><div class="row"><button class="btn" data-act="acClose">'+t('backHome')+'</button><h1 class="grow" style="font-size:20px">'+t(pf?'acT':'acPwT')+'</h1></div>'+
  (pf?'<form class="card" data-form="profile" novalidate style="display:flex;flex-direction:column;gap:12px">'+
   field('ac-name',t('fName'),'<input id="ac-name" type="text" maxlength="30" autocomplete="given-name" value="'+esc(pf.name||me.m.name||'')+'">')+
   field('ac-phone',t('phone'),'<input id="ac-phone" type="tel" inputmode="numeric" autocomplete="tel" value="'+esc(pf.phone||'')+'">')+
   field('ac-goal',t('fGoal'),'<select id="ac-goal">'+['g1','g2','g3'].map(function(g){return '<option value="'+g+'"'+(pf.goal===g?' selected':'')+'>'+t(g)+'</option>';}).join('')+'</select>')+
   '<button class="btn primary" type="submit">'+t('acSave')+'</button></form>':'')+
  '<div class="card"><div class="muted small">'+t('acEmail')+'</div><b class="num">'+esc(user&&user.email||'')+'</b>'+(pf?'<div class="muted small" style="margin-top:6px">'+t('acEmailNote')+'</div>':'')+'</div>'+
  '<form class="card" data-form="passwd" novalidate style="display:flex;flex-direction:column;gap:12px">'+(pf?'<h2>'+t('acPwT')+'</h2>':'')+'<div class="muted small">'+t('acPwNote')+'</div>'+
   field('ac-p1',t('fPass'),'<input id="ac-p1" type="password" autocomplete="new-password">')+field('ac-p2',t('fPass2'),'<input id="ac-p2" type="password" autocomplete="new-password">')+
   errLine(acctErr)+'<button class="btn primary" type="submit">'+t('acPwBtn')+'</button></form></div>';
}
function newPassView(){
 return '<form class="scroll" data-form="newpass" novalidate style="gap:14px;padding-top:28px"><div style="display:flex;flex-direction:column;align-items:center;gap:18px">'+logo()+'</div><h1>'+t('npTitle')+'</h1><div class="muted">'+t('npNote')+'</div>'+
  field('np-1',t('fPass'),'<input id="np-1" type="password" autocomplete="new-password">')+field('np-2',t('fPass2'),'<input id="np-2" type="password" autocomplete="new-password">')+
  errLine(authErr)+'<button class="btn primary wide" type="submit">'+t('npBtn')+'</button><button class="link" type="button" data-act="npCancel">'+t('npCancel')+'</button></form>';
}
function signupView(){
 var s=su.step, body='';
 if(s===1)body='<div class="muted">'+t('suInvite2')+'</div>'+
  field('su-email',t('email'),'<input id="su-email" type="email" inputmode="email" autocomplete="username" value="'+esc(su.email)+'">')+
  field('su-phone',t('phone'),'<input id="su-phone" type="tel" inputmode="numeric" autocomplete="tel" value="'+esc(su.phone)+'">')+
  field('su-code',t('code'),'<input id="su-code" type="text" autocapitalize="characters" autocomplete="off" value="'+esc(su.code)+'">');
 else if(s===2)body='<div class="card" style="color:var(--soft);font-size:14px;line-height:1.5">'+t('agreeText')+'</div>'+
  '<label class="check" for="su-a1"><input id="su-a1" type="checkbox"'+(su.a1?' checked':'')+'>'+t('agree1')+'</label>'+
  '<label class="check" for="su-a2"><input id="su-a2" type="checkbox"'+(su.a2?' checked':'')+'>'+t('agree2')+'</label>';
 else if(s===3)body=field('su-name',t('fName'),'<input id="su-name" type="text" maxlength="30" autocomplete="given-name" value="'+esc(su.name)+'">')+
  field('su-gender',t('fGender'),'<select id="su-gender"><option value="m"'+(su.gender==='m'?' selected':'')+'>'+t('male')+'</option><option value="f"'+(su.gender==='f'?' selected':'')+'>'+t('female')+'</option></select>')+
  field('su-goal',t('fGoal'),'<select id="su-goal">'+['g1','g2','g3'].map(function(g){return '<option value="'+g+'"'+(su.goal===g?' selected':'')+'>'+t(g)+'</option>';}).join('')+'</select>');
 else body=field('su-pass',t('fPass'),'<input id="su-pass" type="password" autocomplete="new-password">')+
  field('su-pass2',t('fPass2'),'<input id="su-pass2" type="password" autocomplete="new-password">');
 return '<form class="scroll" data-form="signup" novalidate><div><div class="muted">'+t('suStep')+' '+s+' / 4</div><h1>'+t('su'+s)+'</h1></div>'+body+errLine(su.err)+
  '<div style="flex:1 1 0"></div><button class="btn primary wide" type="submit">'+(s<4?t('nextBtn'):t('createBtn'))+'</button>'+
  '<button class="btn" type="button" data-act="suBack">'+t('backHome')+'</button></form>';
}
function claimView(){
 return '<form class="scroll" data-form="claim" novalidate style="gap:14px;padding-top:28px"><h1>'+t('claimTitle')+'</h1><div class="muted">'+t('claimNote')+'</div><div class="muted num">'+esc(user.email||'')+'</div>'+
  field('cl-code',t('code'),'<input id="cl-code" type="text" autocapitalize="characters" autocomplete="off">')+errLine(claimErr)+
  '<button class="btn primary wide" type="submit">'+t('claimBtn')+'</button><button class="btn" type="button" data-act="logout">'+t('logout')+'</button></form>';
}
async function doLogin(){
 var e=document.getElementById('li-email').value.trim(), p=document.getElementById('li-pass').value;authErr='';
 if(!okEmail(e)||!p){authErr=t('lErr');render(true);return;}
 var r;try{r=await sb.auth.signInWithPassword({email:e,password:p});}catch(x){r={error:x};}
 if(r.error||!r.data||!r.data.user){var lm=String(r.error&&r.error.message||'');if(/not confirmed/i.test(lm)){confirmSent=e;authErr=t('lNotConf');}else authErr=/fetch|network/i.test(lm)?t('errNet'):t('lErr');render(true);return;}
 confirmSent='';
 user=r.data.user;await enter(false);
}
async function claim(code){var mid=await q(sb.rpc('claim_member',{code:code}));return mid;}
async function signupSubmit(){
 var g=function(id){return document.getElementById(id);}, s=su.step;su.err='';
 if(s===1){su.email=g('su-email').value.trim();su.phone=g('su-phone').value.replace(/\D/g,'');su.code=g('su-code').value.trim();
  if(!okEmail(su.email))su.err=t('errEmail');else if(!/^\d{8}$/.test(su.phone))su.err=t('errPhone');else if(su.code.length<4)su.err=t('errCode');}
 else if(s===2){su.a1=g('su-a1').checked;su.a2=g('su-a2').checked;if(!su.a1||!su.a2)su.err=t('errAgree');}
 else if(s===3){su.name=g('su-name').value.trim();su.gender=g('su-gender').value;su.goal=g('su-goal').value;if(!su.name)su.err=t('errName');}
 else{var p=g('su-pass').value,pb=g('su-pass2').value;
  if(p.length<6)su.err=t('errPass');else if(p!==pb)su.err=t('errPass2');
  else{var r;try{r=await sb.auth.signUp({email:su.email,password:p});}catch(x){r={error:x};}
   if(r.error){su.err=/already|registered|exists/i.test(String(r.error.message))?t('errTaken'):/fetch|network/i.test(String(r.error.message))?t('errNet'):esc(r.error.message);}
   else if(!r.data||!r.data.session){
    try{localStorage.setItem('kunaba-pending',JSON.stringify({uid:r.data&&r.data.user&&r.data.user.id||'',email:su.email.toLowerCase(),code:su.code,profile:{name:su.name,gender:su.gender,goal:su.goal,phone:su.phone,agreedAt:new Date().toISOString()}}));}catch(x){}
    confirmSent=su.email;su=null;authErr='';forgot=false;render(false);return;}
   else{user=r.data.session.user;
    try{localStorage.setItem('kunaba-pending',JSON.stringify({uid:user.id,profile:{name:su.name,gender:su.gender,goal:su.goal,phone:su.phone,agreedAt:new Date().toISOString()}}));}catch(x){}
    var code=su.code;su=null;var mid=null;try{mid=await claim(code);}catch(x){}
    if(!mid)claimErr=t('claimErr');
    await enter(false);if(phase==='app')toast(t('welcome'));return;}}
  render(true);return;}
 if(!su.err)su.step++;
 render(false);
}

/* ---------- member views ---------- */
var ICONS={
 home:'<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 schedule:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 meals:'<path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5M9 3v5M17 21V3c-2 2-3 5-3 8h3"/>',
 history:'<path d="M4 20V11M10 20V5M16 20v-6M21 20H3"/>',
 chat:'<path d="M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-9l-5 4V6a1 1 0 0 1 1-1z"/>',
 list:'<circle cx="9" cy="8" r="3.5"/><path d="M2.500 20c.6-3.600 3.200-5.500 6.500-5.500s5.900 1.900 6.500 5.500"/><circle cx="17.500" cy="9" r="2.500"/><path d="M17 14.600c2.500.3 4 1.900 4.600 5.400"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14h3M8 17h6"/>',
 more:'<rect x="4" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500"/>'};
function icon(n,size){return '<svg viewBox="0 0 24 24" width="'+(size||22)+'" height="'+(size||22)+'" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:block">'+ICONS[n]+'</svg>';}
function tabBtn(act,v,on,label,badge){return '<button data-act="'+act+'" data-v="'+v+'"'+(on?' aria-current="page"':'')+'><span class="tic">'+icon(v)+'</span><span>'+label+'</span>'+(badge?' <span class="pill gold num tbadge">'+badge+'</span>':'')+'</button>';}
function tabs(){var ts=[['home','home'],['schedule','sched'],['meals','meals'],['history','hist'],['chat','chat']], un=me?unread(me):0;return '<nav class="tabs" style="grid-template-columns:repeat('+ts.length+',1fr)">'+ts.map(function(x){return tabBtn('go',x[0],view===x[0],t(x[1]),x[0]==='chat'&&un?un:0);}).join('')+'</nav>';}
function taskRow(c,k){
 var title, sub, right='', cls='task', done=isDone(c,k), s=tstate(c,k.id);
 if(k.type==='c'){title=t('cardio')+cardioTail(k)+' · '+k.min+' '+t('min');sub=s.pts?('+'+s.pts+' '+t('pts')+' · '+s.did+' '+t('min')):('+'+k.min+' '+t('pts'));
  if(!done)right='<button class="btn" data-act="cardio" data-id="'+k.id+'">'+t('enterMin')+'</button>';}
 else if(isLed(k)){title=t('workout')+' '+wNum(c,k)+' · '+t('withCoach');sub=t('coachMarks');}
 else{title=t('workout')+' '+wNum(c,k)+' · '+t(k.focus);sub='+50 '+t('pts');
  if(!done){cls+=' now';var lg=s.log||{},started=Object.keys(lg).some(function(x){return lg[x].some(function(l){return l.done;});});right='<button class="btn primary" data-act="open" data-id="'+k.id+'">'+(started?t('cont'):t('start'))+'</button>';}
  else right='<button class="btn" data-act="open" data-id="'+k.id+'">'+t('viewBtn')+'</button>';}
 var when=taskWhen(k);if(when)sub='<b style="color:var(--gold);font-weight:700">'+when+'</b> · '+sub;
 var form='';
 if(openCardio===k.id)form='<form data-form="cardio" data-id="'+k.id+'" style="flex-basis:100%;display:flex;flex-direction:column;gap:8px"><div class="muted small">'+t('photoLater')+'</div><div class="row"><label for="min-'+k.id+'" class="grow">'+t('didMin')+'</label><input id="min-'+k.id+'" type="number" inputmode="numeric" min="1" max="300" value="'+(s.did||k.min)+'"><button class="btn primary" type="submit">'+t('save')+'</button></div></form>';
 return '<div class="'+cls+'"><span class="dot'+(done?' on':'')+'"></span><div class="grow"><div style="font-weight:600">'+title+'</div><div class="muted small">'+sub+'</div></div>'+right+form+'</div>';
}
// Home answers two questions at a glance: where am I this week, and what do I do today.
function ringSvg(pct,size){var r=42, c=2*Math.PI*r, off=c*(1-Math.max(0,Math.min(100,pct))/100);
 return '<div style="position:relative;flex:none;width:'+size+'px;height:'+size+'px"><svg viewBox="0 0 100 100" aria-hidden="true" style="display:block;width:100%;height:100%;transform:rotate(-90deg)"><circle cx="50" cy="50" r="'+r+'" fill="none" stroke="var(--raise)" stroke-width="10"/>'+
  (pct>0?'<circle class="ring-fg" style="--ring-c:'+c.toFixed(1)+'" cx="50" cy="50" r="'+r+'" fill="none" stroke="var(--green)" stroke-width="10" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/>':'')+'</svg>'+
  '<div class="num" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center"><b style="font-size:'+Math.round(size*0.25)+'px;line-height:1">'+pct+'%</b></div></div>';}
function heroCard(c){
 var ts=tasks(c), doneN=ts.filter(function(k){return isDone(c,k);}).length, pct=pctOf(c), pts=points(c), left=leftOf(c), lvl=Math.floor(pts/300)+1;
 var stat=function(v,l,col){return '<div class="row" style="gap:8px;align-items:baseline"><b class="num" style="font-size:20px;min-width:44px;text-align:right;color:'+(col||'var(--text)')+'">'+v+'</b><span class="muted small">'+l+'</span></div>';};
 return '<div class="card"><div class="row" style="gap:16px"><div role="img" aria-label="'+t('hmWeek')+': '+pct+'%">'+ringSvg(pct,104)+'</div><div class="grow" style="display:flex;flex-direction:column;gap:6px;min-width:0">'+
  '<div><div class="muted small">'+t('hmWeek')+'</div><b class="num">'+doneN+' / '+ts.length+'</b> <span class="muted small">'+t('hmTasksOf')+'</span></div>'+
  (c.pr.streak>0?stat(c.pr.streak,t('hmStreak'),'var(--gold)'):'')+stat(pts.toLocaleString('en-US'),t('hmPts')+' · '+lvl+'-'+t('hmLvl'))+(left==null?'':stat(left,t('hmLeft')))+'</div></div>'+
  (ts.length&&doneN===ts.length?'<div style="margin-top:12px;padding:10px 12px;border-radius:12px;background:var(--green-bg);color:var(--green);font-weight:700">✓ '+t('hmAllDone')+'</div>':'')+'</div>';
}
function todayCard(c){
 var td=today(), now=new Date(), rows=[], st=sessTime(c,now), onLv=c.leaves.indexOf(td)>=0;
 var row=function(col,tm,ic,label,sub){return '<div class="row" style="gap:12px;margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--raise);border-left:4px solid '+col+'"><b class="num" style="flex:none;width:48px;color:'+col+'">'+tm+'</b><span class="grow" style="min-width:0"><span style="display:block;font-weight:600">'+ic+' '+label+'</span>'+(sub?'<span class="muted small">'+sub+'</span>':'')+'</span></div>';};
 if(st)rows.push({k:st,h:row(onLv?'var(--blue)':'var(--green)',st,ICON.coach,t('k_coach'),onLv?t('hmOnLeave'):'')});
 actsOn(c,td).forEach(function(a){rows.push({k:a.tm+(a.after?'~':''),h:row('var(--gold)',a.after?'↳':a.tm,ICON[a.k],t('k_'+a.k)+actTail(a),'')});});
 tasks(c).forEach(function(k){if(k.d===td){var dn=isDone(c,k), tm=/^\d\d:\d\d$/.test(k.tm||'')?k.tm:'—';rows.push({k:(tm==='—'?'99:99':tm)+'z',h:row('var(--gold)',tm,k.type==='c'?ICON.cardio:ICON.solo,taskTitle(c,k),(dn?'✓ '+t('hmDoneMark'):t('hmTaskToday')))});}});
 rows.sort(function(a,b){return a.k<b.k?-1:a.k>b.k?1:0;});
 var up=upcoming(c).filter(function(d){return c.leaves.indexOf(ymd(d))<0&&ymd(d)!==td;}), nx=up[0];
 return '<div class="card"><div class="row"><h2 class="grow">'+t('hmToday')+'</h2><span class="muted small num">'+dayLabel(now)+'</span></div>'+
  (rows.length?rows.map(function(x){return x.h;}).join(''):'<div style="margin-top:10px;font-weight:600">'+t('hmNothing')+'</div>'+(tasks(c).some(function(k){return !isDone(c,k);})?'<div class="muted small" style="margin-top:4px">'+t('hmFromList')+'</div>':''))+
  '<button data-act="go" data-v="schedule" class="row" style="width:100%;text-align:left;background:none;color:inherit;margin-top:12px;padding-top:12px;border-top:1px solid var(--raise);min-height:44px"><span class="grow"><span class="muted small" style="display:block">'+t('hmNextSess')+'</span><b>'+(nx?dayLabel(nx)+' · '+hmOf(nx):t('noNext'))+'</b></span><span class="muted" aria-hidden="true">›</span></button></div>';
}
function homeView(){
 var c=me, ts=tasks(c), doneN=ts.filter(function(k){return isDone(c,k);}).length;
 var settings=pinStage?'<div class="card" style="display:flex;flex-direction:column;align-items:center;gap:14px">'+keypad(pinStage==='new'?t('pinNew'):t('pinAgain'),t('pinNote'))+'<button class="btn" data-act="pinCancel">'+t('rCancel')+'</button></div>':'';
 return '<div class="scroll"><div class="row" style="align-items:flex-start"><h1 class="grow">'+greet()+', '+esc(nameOf(c))+'</h1>'+menuBtn()+'</div>'+settings+heroCard(c)+todayCard(c)+
  (CONTEST.on?'<button class="card row" data-act="go" data-v="board" style="text-align:left;width:100%;background:var(--gold-bg);outline:1px solid var(--gold)"><span class="grow"><span class="muted small" style="display:block">'+t('lbLive')+'</span><b>'+(CONTEST.title?esc(CONTEST.title):t('lb'))+'</b></span><b style="color:var(--gold)">'+t('lbSee')+'</b></button>':'')+
  '<div class="row" style="justify-content:space-between;margin-top:4px"><h2>'+t('tasks')+'</h2><b class="num" style="color:var(--green)">'+doneN+' / '+ts.length+'</b></div>'+
  (ts.length?ts.map(function(k){return taskRow(c,k);}).join(''):'<div class="card muted">'+t('noTasks')+'</div>')+kcalCard(c)+nextMealCard(c)+dailyCard(c)+bodyCard(c)+'</div>'+tabs();
}
function workoutView(){
 var c=me, k=taskById(c,taskId);if(!k||k.type!=='w'||isLed(k)){view='home';return homeView();}
 var done=isDone(c,k), log=logOf(c,k,false), total=0, dn=0, ro=done?' disabled':'';
 var list=k.ex.map(function(e,i){var rowsDone=0;
  var rows=log[e.k].map(function(l,j){var lab=t('set')+' '+(j+1);total++;if(l.done){dn++;rowsDone++;}
   return '<div class="row" style="margin-top:8px"><b class="num" style="width:52px">'+lab+'</b>'+
    '<input id="ml-'+i+'-'+j+'-kg" type="number" inputmode="decimal" min="0" aria-label="'+lab+', '+t('bKg')+'" data-d="3" data-i="'+i+'" data-j="'+j+'" data-f="kg" value="'+l.kg+'" style="flex:1;min-width:0"'+ro+'>'+
    '<input id="ml-'+i+'-'+j+'-reps" type="number" inputmode="numeric" min="1" aria-label="'+lab+', '+t('bReps')+'" data-d="3" data-i="'+i+'" data-j="'+j+'" data-f="reps" value="'+l.reps+'" style="flex:1;min-width:0"'+ro+'>'+
    '<button class="btn'+(l.done?' primary':'')+'" data-act="set" data-i="'+i+'" data-j="'+j+'" aria-pressed="'+!!l.done+'" aria-label="'+lab+': '+t('didIt')+'"'+ro+'>'+(l.done?'✓':t('didIt'))+'</button></div>';}).join('');
  return '<div class="card"><div class="row"><div class="grow"><b>'+exName(e.k)+'</b><div class="muted num">'+e.sets+' × '+e.reps+' · '+e.kg+' '+t('kg')+'</div></div>'+(rowsDone>=e.sets?'<span class="dot on"></span>':'')+'</div>'+
   '<div class="row muted small" style="margin-top:10px"><span style="width:52px"></span><span style="flex:1">'+t('sKg')+'</span><span style="flex:1">'+t('sReps')+'</span><span style="width:72px"></span></div>'+rows+'</div>';}).join('');
 return '<div class="scroll"><div class="row"><button class="btn" data-act="go" data-v="home">'+t('backHome')+'</button><div class="grow"><h1 style="font-size:20px">'+t('workout')+' '+wNum(c,k)+' · '+t(k.focus)+'</h1><div class="muted num">'+dn+' / '+total+' '+t('setsDone')+'</div></div></div>'+
  (k.note?'<div class="card" style="color:var(--soft);font-size:13px">'+t('noteLbl')+': '+esc(k.note)+'</div>':'')+(total&&!done?'<div class="muted small">'+t('setHint')+'</div>':'')+list+
  (!total?'<div class="card muted">'+t('noProg')+'</div>':done?'<div class="card" style="background:var(--green-bg);font-weight:700">'+t('finished')+'</div>':
   '<button class="btn primary wide" data-act="finish"'+(dn<total?' disabled':'')+'>'+t('finish')+'</button>'+(dn<total?'<div class="muted small" style="text-align:center">'+t('finishMore')+'</div>':''))+'</div>';
}
function payCard(c){
 if(!c.months.length)return '<div class="card muted">'+t('noPack')+'</div>';
 var am=curMonth(c), from=Math.min(am?am.ym:nowYm(),nowYm()), shown=c.months.filter(function(x){return x.ym>=from;});if(!shown.length)shown=c.months.slice(-1);
 var un=shown.filter(function(x){return !x.paid;})[0], last=shown[shown.length-1];
 var list='<div class="muted small num" style="margin-top:8px">'+shown.map(function(x){return monthLabel(x.ym)+' · '+x.pack+' '+t('sessions')+' · '+(x.paid?t('cPaid'):t('cUnpaid'));}).join('<br>')+'</div>';
 if(un)return '<div class="card" style="background:var(--gold-bg);outline:1px solid var(--gold)"><b>'+t('payFor')+': '+monthLabel(un.ym)+'</b><div class="muted small num">'+un.pack+' '+t('sessions')+' · '+price(un)+'</div>'+list+'<div class="muted small" style="margin-top:8px">'+t('payNote')+'</div></div>';
 return '<div class="card" style="background:var(--green-bg);outline:1px solid var(--green)"><b>'+(lang==='mn'?monthLabel(last.ym)+' '+t('paidUntil'):t('paidUntil')+' '+monthLabel(last.ym))+'</b>'+list+'<div class="muted small num" style="margin-top:8px">'+t('nextPay')+': '+monthLabel(last.ym+1)+'</div></div>';
}
function scheduleView(){
 var c=me, now=new Date(), y=now.getFullYear(), m=now.getMonth(), used=leavesUsed(c), cm=curMonth(c), att=attended(c);
 var ups=upcoming(c), marks={};
 for(var md=1,mdim=new Date(y,m+1,0).getDate();md<=mdim;md++){var mdt=new Date(y,m,md);if(sessTime(c,mdt))marks[md]=c.leaves.indexOf(ymd(mdt))>=0?'l':'s';}
 var dic={}, addIc=function(d,ic){dic[d]=(dic[d]||'')+ic;};Object.keys(marks).forEach(function(d){if(marks[d]==='s')addIc(d,ICON.coach);});
 var tdays={}, tlist=tasks(c).filter(function(k){return taskDate(k);}).sort(function(a,b){return (a.d+(a.tm||''))<(b.d+(b.tm||''))?-1:1;});
 tlist.forEach(function(k){var td=taskDate(k);if(td.getFullYear()===y&&td.getMonth()===m){tdays[td.getDate()]=1;addIc(td.getDate(),k.type==='c'?ICON.cardio:ICON.solo);}});
 Object.keys(c.prog.schedule.acts).forEach(function(k){var ad=keyDate(k);if(ad.getFullYear()===y&&ad.getMonth()===m){tdays[ad.getDate()]=1;actsOn(c,k).forEach(function(a){addIc(ad.getDate(),ICON[a.k]);});}});
 var trows=tlist.filter(function(k){return k.d>=ymd(now);}).map(function(k){var dn=isDone(c,k);return '<div class="task"><span class="dot'+(dn?' on':'')+'"></span><div class="grow"><div style="font-weight:600">'+taskTitle(c,k)+'</div><div class="small" style="color:var(--gold);font-weight:700">'+taskWhen(k)+'</div></div></div>';}).join('');
 var cells='';[1,2,3,4,5,6,0].forEach(function(w){cells+='<span class="hd">'+t('wd')[w]+'</span>';});
 var off=(new Date(y,m,1).getDay()+6)%7, dim=new Date(y,m+1,0).getDate();
 for(var i=0;i<off;i++)cells+='<span></span>';
 for(var d=1;d<=dim;d++){var cl=marks[d]||'';if(tdays[d])cl+=' p';else if(d===now.getDate()&&!marks[d])cl+=' t';cells+='<span class="'+cl+'" style="height:44px;flex-direction:column;gap:1px">'+d+'<i aria-hidden="true" style="font-style:normal;font-size:9px;line-height:1;display:flex;gap:1px;min-height:11px">'+(dic[d]||'')+'</i></span>';}
 var rows=upcomingAll(c).map(function(u){var d=u.at, id=ymd(d), on=c.leaves.indexOf(id)>=0;
  if(u.k!=='coach')return '<div class="task" style="border-left:4px solid var(--gold)"><b class="num" style="width:52px;font-size:17px;color:var(--gold)">'+(u.after?'↳':hmOf(d))+'</b><div class="grow"><div style="font-weight:600">'+dayLabel(d)+'</div><div class="small" style="color:var(--gold);font-weight:700">'+ICON[u.k]+' '+t('k_'+u.k)+actTail(u)+'</div></div></div>';
  return '<div class="task"><b class="num" style="width:52px;font-size:17px;color:'+(on?'var(--blue)':'var(--green)')+'">'+hmOf(d)+'</b><div class="grow"><div style="font-weight:600">'+dayLabel(d)+'</div><div class="muted small">'+(on?t('onLeave'):ICON.coach+' '+t('withCoach'))+'</div></div>'+
   (on?'<button class="btn" data-act="unleave" data-id="'+id+'">'+t('cancel')+'</button>':'<button class="btn" data-act="leave" data-id="'+id+'" data-ts="'+d.getTime()+'">'+t('askLeave')+'</button>')+'</div>';}).join('');
 var pack=cm?'<div class="card"><div class="muted small">'+t('pkActive')+'</div><h2>'+monthLabel(cm.ym)+' · '+cm.pack+' '+t('sessions')+'</h2>'+
   '<div class="num" style="font-size:22px;font-weight:800;color:var(--gold);margin-top:6px">'+leftOf(c)+' '+t('left')+'</div>'+
   '<div class="bar" style="margin-top:10px"><i style="width:'+Math.min(100,Math.round(att/cm.pack*100))+'%"></i></div>'+
   '<div class="muted small num" style="margin-top:8px">'+att+' '+t('attended')+' · '+t('leave')+' '+used+' / '+leaveMax(c,nowYm())+' · '+used+' '+t('carried')+'</div></div>':'';
 return '<div class="scroll"><h1>'+t('sched')+'</h1>'+pack+payCard(c)+
  '<div class="card"><h2>'+y+' · '+monthName(m)+'</h2><div class="cal num" style="margin-top:10px">'+cells+'</div>'+
   '<div class="legend"><span><i style="background:var(--green)"></i>'+t('lgS')+'</span><span><i style="background:var(--blue)"></i>'+t('lgL')+'</span><span><i style="border:1px solid var(--gold)"></i>'+t('lgK')+'</span><span><i style="border:1px solid var(--text)"></i>'+t('lgT')+'</span></div><div class="muted small" style="margin-top:6px">'+iconLegend()+'</div></div>'+
  '<h2>'+t('upcoming')+'</h2>'+(rows||'<div class="card muted">'+t('noNext')+'</div>')+(trows?'<h2>'+t('tkList')+'</h2>'+trows:'')+'<div class="muted small">'+t('rule')+'</div></div>'+tabs();
}
function itemTable(it,col,rec){
 var sets=Array.isArray(it.sets)?it.sets:[];
 return '<div class="hx"><div class="hx-h"><span style="color:'+col+'">'+exName(it.k)+(rec?' <span class="pill gold" style="padding:2px 8px;margin-left:4px">'+ICON.trophy+' '+t('rcBadge')+'</span>':'')+'</span><span class="muted small num">'+sets.length+' '+t('hSetsN')+'</span></div>'+
  '<table><thead><tr><th scope="col">'+t('hSetCol')+'</th><th scope="col">'+t('hKgCol')+'</th><th scope="col">'+t('hRepCol')+'</th></tr></thead><tbody>'+
  sets.map(function(st,j){return '<tr><th scope="row">'+(j+1)+'</th><td>'+esc(st.kg)+'</td><td>'+esc(st.reps)+'</td></tr>';}).join('')+'</tbody></table></div>';
}
function historyList(c){
 var out='', lastM='', recs=recordMap(c).by;
 c.sessions.forEach(function(h){
  var d=new Date(h.created_at), items=Array.isArray(h.items)?h.items:[], coach=h.kind==='coach', col=coach?'var(--green)':'var(--gold)', mk=d.getFullYear()*12+d.getMonth();
  if(mk!==lastM){lastM=mk;var n=c.sessions.filter(function(x){var xd=new Date(x.created_at);return xd.getFullYear()*12+xd.getMonth()===mk;}).length;
   out+='<div class="row" style="margin-top:6px"><h2 class="grow">'+monthLabel(mk)+'</h2><span class="muted small num">'+n+' '+t('hCount')+'</span></div>';}
  var nsets=0, vol=0;items.forEach(function(it){(Array.isArray(it.sets)?it.sets:[]).forEach(function(st){nsets++;vol+=(Number(st.kg)||0)*(Number(st.reps)||0);});});
  out+='<div class="card" style="border-left:4px solid '+col+'"><div class="row"><div class="grow"><b>'+dayLabel(d)+'</b><div class="muted small num">'+p2(d.getHours())+':'+p2(d.getMinutes())+'</div></div><span class="pill'+(coach?'':' gold')+'">'+(coach?t('hCoach'):t('hSolo'))+'</span></div>'+
   '<div class="small num" style="margin-top:8px;color:var(--soft)">'+items.length+' '+t('exercises')+' · '+nsets+' '+t('hSetsN')+' · '+t('hVol')+' <b style="color:'+col+'">'+Math.round(vol).toLocaleString('en-US')+' '+t('kg')+'</b>'+(sessionKcal(c,h)?' · <b style="color:var(--gold)">≈ '+sessionKcal(c,h)+' '+t('kcal')+'</b>':'')+'</div>'+
   items.map(function(it){return itemTable(it,col,(recs[h.id]||{})[it.k]);}).join('')+(h.note?'<div class="small" style="margin-top:12px;padding:10px 12px;border-radius:10px;background:var(--raise);color:var(--soft)"><b>'+t('noteLbl')+':</b> '+esc(h.note)+'</div>':'')+'</div>';
 });
 return out;
}
/* ---------- personal records ---------- */
// A record is a heavier top weight than any earlier session for that exercise. The first time an exercise is logged sets the baseline, it is not a record.
function topKg(it){var mx=0;(Array.isArray(it.sets)?it.sets:[]).forEach(function(st){var kg=Number(st.kg)||0;if((Number(st.reps)||0)>0&&kg>mx)mx=kg;});return mx;}
function recordMap(c){var best={}, out={}, bestAt={};c.sessions.slice().sort(function(a,b){return Date.parse(a.created_at)-Date.parse(b.created_at);}).forEach(function(h){(Array.isArray(h.items)?h.items:[]).forEach(function(it){var mx=topKg(it);if(!it.k||mx<=0)return;
  if(best[it.k]>0&&mx>best[it.k]){(out[h.id]=out[h.id]||{})[it.k]={kg:mx,prev:best[it.k]};}if(!(best[it.k]>=mx)){best[it.k]=mx;bestAt[it.k]=h.created_at;}});});
 return{by:out,best:best,at:bestAt};}
var summaryId=null;
function summaryView(){
 var c=me, h=c.sessions.filter(function(x){return x.id===summaryId;})[0];if(!h){view='home';return homeView();}
 var items=Array.isArray(h.items)?h.items:[], nsets=0, vol=0;items.forEach(function(it){(Array.isArray(it.sets)?it.sets:[]).forEach(function(st){nsets++;vol+=(Number(st.kg)||0)*(Number(st.reps)||0);});});
 var kc=sessionKcal(c,h), rec=recordMap(c).by[h.id]||{}, rk=Object.keys(rec);
 var tile=function(v,l,col){return '<div style="flex:1 1 40%;min-width:120px;padding:12px;border-radius:14px;background:var(--raise)"><b class="num" style="display:block;font-size:22px;color:'+(col||'var(--text)')+'">'+v+'</b><span class="muted small">'+l+'</span></div>';};
 return '<div class="scroll" style="padding-top:28px"><div style="display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center"><div class="pop" aria-hidden="true" style="width:84px;height:84px;border-radius:50%;background:var(--green);color:var(--on);display:flex;align-items:center;justify-content:center;font-size:44px;font-weight:800">✓</div><h1>'+t('smT')+'</h1><div class="muted">'+t('smSub')+', '+esc(nameOf(c))+'</div></div>'+
  '<div class="card"><div class="row" style="flex-wrap:wrap;gap:8px">'+tile(Math.round(vol).toLocaleString('en-US')+' '+t('kg'),t('smVol'),'var(--green)')+tile('+50',t('smPts'),'var(--gold)')+tile(nsets,t('smSets')+' · '+items.length+' '+t('smEx'))+(kc?tile('≈ '+kc,t('smKcal')):'')+'</div></div>'+
  (rk.length?'<div class="card" style="outline:1px solid var(--gold);background:var(--gold-bg)"><h2 style="color:var(--gold)">'+ICON.trophy+' '+t('smRec')+(rk.length>1?' · '+rk.length:'')+'</h2>'+rk.map(function(k){return '<div class="row" style="margin-top:10px"><span class="grow" style="font-weight:600">'+exName(k)+'</span><b class="num" style="font-size:18px">'+fmtN(rec[k].kg)+' '+t('kg')+'</b><span class="muted small num">'+t('smWas')+' '+fmtN(rec[k].prev)+'</span></div>';}).join('')+'</div>':'')+
  '<div style="flex:1 1 0"></div><button class="btn primary wide" data-act="go" data-v="home">'+t('smHome')+'</button><button class="btn wide" data-act="go" data-v="history">'+t('smHist')+'</button></div>';
}
/* ---------- progress charts ---------- */
// One series per chart, one axis. Line in the brand green, values and labels in text inks; tap a point for its exact value.
var chMetric='weight', chEx='', chSel={};
function fmtN(v){return String(Math.round(v*10)/10);}
function lineChart(id,pts,unit){
 var W=320,H=168,L=40,R=16,T=22,B=26, ys=pts.map(function(p){return p.y;}), lo=Math.min.apply(null,ys), hi=Math.max.apply(null,ys);
 if(hi-lo<1e-9){lo-=1;hi+=1;}var padY=(hi-lo)*0.12;lo-=padY;hi+=padY;
 var t0=pts[0].t, t1=pts[pts.length-1].t, span=t1-t0;
 var X=function(p,i){return L+(span>0?(p.t-t0)/span:(pts.length>1?i/(pts.length-1):0.5))*(W-L-R);}, Y=function(v){return T+(1-(v-lo)/(hi-lo))*(H-T-B);};
 var ticks=[lo+padY,(lo+hi)/2,hi-padY], grid=ticks.map(function(v){return '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v).toFixed(1)+'" y2="'+Y(v).toFixed(1)+'" stroke="var(--raise)" stroke-width="1"/><text x="'+(L-6)+'" y="'+(Y(v)+3.5).toFixed(1)+'" text-anchor="end" font-size="10" fill="var(--muted)">'+fmtN(v)+'</text>';}).join('');
 var xy=pts.map(function(p,i){return [X(p,i),Y(p.y)];}), sel=chSel[id], last=pts.length-1;
 var line='<polyline fill="none" stroke="var(--green)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="'+xy.map(function(q){return q[0].toFixed(1)+','+q[1].toFixed(1);}).join(' ')+'"/>';
 var dots=xy.map(function(q,i){return '<circle cx="'+q[0].toFixed(1)+'" cy="'+q[1].toFixed(1)+'" r="'+(i===sel?6:4)+'" fill="var(--green)" stroke="var(--card)" stroke-width="2"/>';}).join('');
 var guide=sel!=null&&xy[sel]?'<line x1="'+xy[sel][0].toFixed(1)+'" x2="'+xy[sel][0].toFixed(1)+'" y1="'+T+'" y2="'+(H-B)+'" stroke="var(--muted)" stroke-width="1" stroke-dasharray="3 3"/>':'';
 var lastLbl=sel==null?'<text x="'+Math.min(W-2,xy[last][0]+4).toFixed(1)+'" y="'+Math.max(12,xy[last][1]-9).toFixed(1)+'" text-anchor="end" font-size="12" font-weight="700" fill="var(--text)">'+fmtN(pts[last].y)+'</text>':'';
 var xl='<text x="'+L+'" y="'+(H-8)+'" font-size="10" fill="var(--muted)">'+esc(pts[0].l)+'</text><text x="'+(W-R)+'" y="'+(H-8)+'" text-anchor="end" font-size="10" fill="var(--muted)">'+esc(pts[last].l)+'</text>';
 var hits=xy.map(function(q,i){return '<button data-act="chPt" data-c="'+id+'" data-i="'+i+'" aria-pressed="'+(i===sel)+'" aria-label="'+esc(pts[i].l)+': '+fmtN(pts[i].y)+' '+unit+'" style="position:absolute;left:'+(q[0]/W*100).toFixed(2)+'%;top:'+(q[1]/H*100).toFixed(2)+'%;width:34px;height:34px;transform:translate(-50%,-50%);background:transparent;border-radius:50%"></button>';}).join('');
 var tip=sel!=null&&xy[sel]?'<div class="num" role="status" style="position:absolute;top:0;left:'+Math.min(78,Math.max(22,xy[sel][0]/W*100)).toFixed(1)+'%;transform:translateX(-50%);padding:3px 8px;border-radius:8px;background:var(--raise);color:var(--text);font-size:12px;font-weight:700;white-space:nowrap">'+esc(pts[sel].l)+' · '+fmtN(pts[sel].y)+' '+unit+'</div>':'';
 return '<div style="position:relative;margin-top:10px"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(pts[0].l)+' '+fmtN(pts[0].y)+' → '+esc(pts[last].l)+' '+fmtN(pts[last].y)+' '+unit+'" style="display:block;width:100%;height:auto;font-family:inherit">'+grid+guide+line+dots+lastLbl+xl+'</svg>'+hits+tip+'</div>';
}
function chgLine(pts,unit){var a=pts[0].y, b=pts[pts.length-1].y;return '<div class="small num" style="margin-top:8px;color:var(--soft)">'+t('pgFirst')+' <b style="color:var(--text)">'+fmtN(a)+' '+unit+'</b> → '+t('pgNow')+' <b style="color:var(--text)">'+fmtN(b)+' '+unit+'</b> <span class="muted">('+fmtDiff(b-a)+')</span></div>';}
function shortDay(d){return (d.getMonth()+1)+'/'+d.getDate();}
function bodySeries(c,f){return c.prog.measures.filter(function(m){return m[f]!=null&&/^\d{4}-\d\d-\d\d$/.test(m.d||'');}).map(function(m){var d=keyDate(m.d);return{t:d.getTime(),l:shortDay(d),y:Number(m[f])};}).filter(function(p){return isFinite(p.y);}).sort(function(a,b){return a.t-b.t;});}
function liftSeries(c){var by={};c.sessions.forEach(function(h){var d=new Date(h.created_at);(Array.isArray(h.items)?h.items:[]).forEach(function(it){var mx=0;(Array.isArray(it.sets)?it.sets:[]).forEach(function(st){var kg=Number(st.kg)||0;if((Number(st.reps)||0)>0&&kg>mx)mx=kg;});if(mx>0&&it.k)(by[it.k]=by[it.k]||[]).push({t:d.getTime(),l:shortDay(d),y:mx});});});
 Object.keys(by).forEach(function(k){by[k].sort(function(a,b){return a.t-b.t;});if(by[k].length<2)delete by[k];});return by;}
function progressCard(c,bare){var open=bare?'<div>':'<div class="card"><h2>'+t('pgT')+'</h2>';
 var has=MF.filter(function(f){return bodySeries(c,f).length>0;}), lifts=liftSeries(c), lk=Object.keys(lifts).sort(function(a,b){return lifts[b].length-lifts[a].length;});
 var anyBody=MF.some(function(f){return bodySeries(c,f).length>=2;});
 if(!anyBody&&!lk.length)return open+'<div class="muted small" style="margin-top:8px">'+t('pgNone')+'</div></div>';
 if(has.indexOf(chMetric)<0)chMetric=has[0]||'weight';if(lk.indexOf(chEx)<0)chEx=lk[0]||'';
 var out=open+'<div class="muted small" style="margin-top:4px">'+t('pgTap')+'</div>';
 if(has.length){var bs=bodySeries(c,chMetric), bu=chMetric==='weight'?t('kgU'):t('cmU');
  out+='<div class="dr-h" style="margin:14px 0 8px">'+t('pgBody')+'</div><div class="row" style="flex-wrap:wrap;gap:6px">'+has.map(function(f){var on=f===chMetric;return '<button class="btn" data-act="chMet" data-f="'+f+'" aria-pressed="'+on+'" style="padding:0 12px;'+(on?'background:var(--text);color:var(--bg)':'')+'">'+t('m_'+f)+'</button>';}).join('')+'</div>'+
   (bs.length>=2?chgLine(bs,bu)+lineChart('b-'+chMetric,bs,bu):'<div class="muted small" style="margin-top:10px">'+t('pgNeed2')+'</div>');}
 if(lk.length){var ls=lifts[chEx], ku=t('kg');
  out+='<div class="dr-h" style="margin:18px 0 4px">'+t('pgLift')+'</div><div class="muted small">'+t('pgLiftNote')+'</div><label class="field" for="ch-ex" style="margin-top:8px">'+t('pgEx')+'<select id="ch-ex">'+lk.map(function(k){return '<option value="'+esc(k)+'"'+(k===chEx?' selected':'')+'>'+exName(k)+' ('+lifts[k].length+')</option>';}).join('')+'</select></label>'+chgLine(ls,ku)+lineChart('l-'+chEx,ls,ku);}
 var rm=recordMap(c), bk=Object.keys(rm.best).sort(function(a,b){return Date.parse(rm.at[b])-Date.parse(rm.at[a]);}).slice(0,6);
 if(bk.length)out+='<div class="dr-h" style="margin:18px 0 4px">'+t('rcT')+'</div><div class="muted small">'+t('rcNote')+'</div>'+bk.map(function(k){return '<div class="row" style="margin-top:8px;padding-top:8px;border-top:1px solid var(--raise)"><span class="grow" style="font-weight:600;min-width:0">'+exName(k)+'</span><b class="num">'+fmtN(rm.best[k])+' '+t('kg')+'</b><span class="muted small num" style="width:44px;text-align:right">'+shortDay(new Date(rm.at[k]))+'</span></div>';}).join('');
 return out+'</div>';
}
function historyView(){return '<div class="scroll"><h1>'+t('hist')+'</h1>'+progressCard(me)+(historyList(me)||'<div class="card muted">'+t('hEmpty')+'</div>')+'</div>'+tabs();}

/* ---------- reminders (push notifications) ---------- */
var pushOn=false;
function pushSupported(){return 'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;}
function b64uToBytes(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';var raw=atob(s),a=new Uint8Array(raw.length);for(var i=0;i<raw.length;i++)a[i]=raw.charCodeAt(i);return a;}
function bytesToB64u(buf){var a=new Uint8Array(buf),s='';for(var i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
async function pushState(){pushOn=false;if(!pushSupported()||!role)return;try{var reg=await navigator.serviceWorker.getRegistration();var sub=reg&&await reg.pushManager.getSubscription();pushOn=!!sub&&Notification.permission==='granted';}catch(e){}}
async function pushEnable(){
 if(!pushSupported()){toast(t('nNoSupport'));return;}
 var perm=await Notification.requestPermission();if(perm!=='granted'){toast(t('nDenied'));return;}
 var reg=await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;
 var key=await q(sb.rpc('push_public_key'));
 if(!key){try{await sb.functions.invoke('reminders',{body:{}});}catch(e){}key=await q(sb.rpc('push_public_key'));}
 if(!key){toast(t('nNotReady'));return;}
 var old=await reg.pushManager.getSubscription();if(old){try{await old.unsubscribe();}catch(e){}}
 var sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64uToBytes(key)});
 var tz='Asia/Ulaanbaatar';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||tz;}catch(e){}
 await q(sb.from('push_subs').delete().eq('endpoint',sub.endpoint));
 var row={endpoint:sub.endpoint,p256dh:bytesToB64u(sub.getKey('p256dh')),auth:bytesToB64u(sub.getKey('auth')),tz:tz};if(role==='member')row.member_id=me.m.id;
 await q(sb.from('push_subs').insert(row));
 pushOn=true;render(true);
 var ok=false;try{var r=await sb.functions.invoke('reminders',{body:{test:true}});ok=!r.error&&r.data&&r.data.sent>0;}catch(e){}
 toast(ok?t('nOk'):t('nOkNoTest'));
}
async function pushDisable(){
 try{var reg=await navigator.serviceWorker.getRegistration();var sub=reg&&await reg.pushManager.getSubscription();if(sub){await q(sb.from('push_subs').delete().eq('endpoint',sub.endpoint));await sub.unsubscribe();}}catch(e){}
 pushOn=false;render(true);toast(t('nOffOk'));
}

/* ---------- chat ---------- */
function chatList(c){
 var coach=role==='coach';
 if(!c.msgs.length)return '<div class="card muted">'+t('chatEmpty')+'</div>';
 return c.msgs.map(function(x){var mine=x.from_coach===coach, d=new Date(x.created_at);
  return '<div style="display:flex;justify-content:'+(mine?'flex-end':'flex-start')+'"><div style="max-width:82%;padding:10px 12px;border-radius:14px;background:'+(mine?'var(--green-bg);outline:1px solid var(--green)':'var(--card)')+'"><div style="white-space:pre-wrap;overflow-wrap:anywhere;font-size:15px">'+esc(x.body)+'</div><div class="muted small num" style="margin-top:4px;text-align:'+(mine?'right':'left')+'">'+(mine?'':(x.from_coach?t('chatCoach'):esc(nameOf(c)))+' · ')+(d.getMonth()+1)+'/'+d.getDate()+' '+p2(d.getHours())+':'+p2(d.getMinutes())+'</div></div></div>';}).join('');
}
function chatForm(){return '<form data-form="chat" novalidate class="row" style="padding:8px 12px;border-top:1px solid var(--raise)"><label class="grow" for="ch-in" style="display:block"><span style="position:absolute;left:-9999px">'+t('chatPh')+'</span><input id="ch-in" type="text" maxlength="1000" autocomplete="off" placeholder="'+t('chatPh')+'" value="'+esc(chatDraft)+'" style="width:100%;height:48px;border-radius:12px;border:0;background:var(--raise);padding:0 12px;font-size:16px"></label><button class="btn primary" type="submit">'+t('chatSend')+'</button></form>';}
function chatView(){return '<div class="scroll" data-chat="1"><h1>'+t('chat')+'</h1><div class="muted small">'+t('chatNoteM')+'</div>'+chatList(me)+'</div>'+chatForm()+tabs();}
function coachChatView(){var c=cur;return '<div class="scroll" data-chat="1"><div class="row"><button class="btn" data-act="mBackTo">'+t('backHome')+'</button>'+avatar(nameOf(c),40)+'<div class="grow"><div class="muted">'+t('chat')+'</div><h1 style="font-size:20px">'+esc(nameOf(c))+'</h1></div></div><div class="muted small">'+t('chatNoteC')+'</div>'+chatList(c)+'</div>'+chatForm();}
function chatOpen(){return phase==='app'&&(role==='member'?view==='chat':coachPage==='chat'&&!!cur);}
async function pollChat(){if(!chatOpen()||pending)return;var c=role==='member'?me:cur, n=c.msgs.length, last=n?c.msgs[n-1].id:'';
 var ms=await fetchMsgs(c);if(!chatOpen()||(role==='member'?me:cur)!==c)return;
 if(ms.length!==n||(ms.length&&ms[ms.length-1].id!==last)){c.msgs=ms;render(true);try{await markRead(c);}catch(e){}}}

/* ---------- calorie estimate ---------- */
// A rough MET estimate, not a measurement. Strength work: about 3 s per rep plus 90 s rest per set gives the duration;
// intensity runs from MET 3.5 (light) to 6 (heavy) with the average load relative to body weight. Cardio: MET 7.
function bodyKg(c){var ms=c.prog.measures;for(var i=ms.length-1;i>=0;i--)if(ms[i].weight>0)return ms[i].weight;return 70;}
function sessionKcal(c,h){var items=Array.isArray(h.items)?h.items:[], sec=0, load=0, reps=0;
 items.forEach(function(it){(Array.isArray(it.sets)?it.sets:[]).forEach(function(st){var r=Math.min(Math.max(Number(st.reps)||0,0),100), k=Math.min(Math.max(Number(st.kg)||0,0),500);sec+=r*3+90;load+=k*r;reps+=r;});});
 if(!sec)return 0;var w=bodyKg(c), ratio=reps?load/reps/w:0, met=Math.min(6,3.5+2.5*Math.min(ratio/0.75,1));return Math.round(met*w*(sec/3600)/5)*5;}
function cardioKcal(c,min,ct){return Math.round((CT[ctOk(ct)]||7)*bodyKg(c)*(min/60)/5)*5;}
function todayKcal(c){var td=today(), w=0, cd=0;
 c.sessions.forEach(function(h){if(ymd(new Date(h.created_at))===td)w+=sessionKcal(c,h);});
 if(c.pr.rev===c.prog.rev)tasks(c).forEach(function(k){var s=c.pr.tasks[k.id];if(k.type==='c'&&s&&s.at===td&&s.did>0)cd+=cardioKcal(c,s.did,k.ct);});
 return{w:w,c:cd,all:w+cd};}
function kcalCard(c){var k=todayKcal(c);if(!k.all)return '';
 return '<div class="card"><div class="row"><div class="grow"><span class="muted small" style="display:block">'+t('kcToday')+'</span><b class="num" style="font-size:24px;color:var(--gold)">≈ '+k.all.toLocaleString('en-US')+' '+t('kcal')+'</b></div><div class="muted small num" style="text-align:right">'+(k.w?t('kcParts')+' '+k.w+'<br>':'')+(k.c?t('kcCardio')+' '+k.c:'')+'</div></div><div class="muted small" style="margin-top:8px">'+t('kcNote')+'</div></div>';}

/* ---------- colour theme ---------- */
var theme='dark';try{var st0=localStorage.getItem('kunaba-theme');if(st0==='light'||st0==='auto'||st0==='dark')theme=st0;}catch(e){}
function applyTheme(){var eff=theme;if(eff==='auto')eff=window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';
 if(eff==='light')document.documentElement.setAttribute('data-theme','light');else document.documentElement.removeAttribute('data-theme');
 var mt=document.querySelector('meta[name="theme-color"]');if(mt)mt.setAttribute('content',eff==='light'?'#F5F6F4':'#0E1112');}
applyTheme();
try{window.matchMedia('(prefers-color-scheme: light)').addEventListener('change',function(){if(theme==='auto')applyTheme();});}catch(e){}

/* ---------- side menu ---------- */
var menuOpen=false;
function menuBtn(){return '<button class="btn" data-act="menu" aria-label="'+t('menu')+'" aria-haspopup="dialog" aria-expanded="'+menuOpen+'" style="width:48px;padding:0;font-size:22px;line-height:1">☰</button>';}
function drawer(){
 if(!menuOpen||phase!=='app')return '';
 var item=function(act,label,gold){return '<button class="dr-item'+(gold?' gold':'')+'" data-act="'+act+'">'+label+'</button>';};
 var sec=function(h){return '<div class="dr-h">'+h+'</div>';};
 var who=role==='member'&&me?esc(nameOf(me)):(user&&user.email?esc(user.email):'');
 var th=function(v,label){return '<button class="dr-item" data-act="theme" data-v="'+v+'" aria-pressed="'+(theme===v)+'"'+(theme===v?' style="outline:2px solid var(--green)"':'')+'>'+(theme===v?'✓ ':'')+label+'</button>';};
 var body=sec(t('thT'))+th('dark',t('thDark'))+th('light',t('thLight'))+th('auto',t('thAuto'))+'<div class="dr-note">'+t('thNote')+'</div>'+sec(t('mApp'))+'<div class="dr-note">'+t('langNow')+'</div>'+item('lang',t('langTo'))+item('refresh',t('refresh'))+(role==='member'?item('inOpen',t('inOpen')):'');
 body+=sec(t('mNotif'))+(pushOn?item('nTest',t('nTest'))+item('nOff',t('nOff')):item('nOn',t('nOn'),true))+'<div class="dr-note">'+t(role==='member'?'nHint':'nHintCoach')+'</div>';
 if(role==='member'&&me&&pushOn)body+='<div class="dr-note" style="font-weight:700">'+t('nfT')+'</div>'+['train','meal','water'].map(function(k){var on=notifOn(me,k);return '<button class="dr-item" data-act="nfTog" data-k="'+k+'" role="switch" aria-checked="'+on+'">'+(on?'✓ ':'✕ ')+t('nf_'+k)+' · '+t(on?'nfOn':'nfOff')+'</button>';}).join('');
 if(role==='member')body+=sec(t('mLock'))+(pinRec()?item('pinOff',t('pinOff')):item('pinSet',t('pinSet')))+'<div class="dr-note">'+t('pinNote')+'</div>';
 body+=sec(t('mAcct'))+item('acOpen',t(role==='member'?'acOpen':'acOpenCoach'))+item('logout',t('logout'));
 return '<button class="dr-bg" data-act="menuClose" aria-label="'+t('menuClose')+'"></button><aside class="drawer" role="dialog" aria-modal="true" aria-label="'+t('menuT')+'"><div class="row"><div class="grow"><b style="font-size:18px">'+t('menuT')+'</b><div class="muted small">'+who+'</div></div><button class="btn" data-act="menuClose" aria-label="'+t('menuClose')+'" style="width:48px;padding:0;font-size:20px">✕</button></div>'+body+'<div style="flex:1"></div><div class="muted small num">Kunaba · '+t('ver')+' '+VERSION+'</div></aside>';
}

/* ---------- coach: tabs, schedule agenda, more ---------- */
var coachHome='list', calDay=null;
function coachTabs(){var ts=[['list','ctMembers'],['cal','ctCal'],['more','ctMore']], un=0;if(C)C.members.forEach(function(c){un+=unread(c)+(c.m.active?lvNew(c).length:0);});
 return '<nav class="tabs" style="grid-template-columns:repeat(3,1fr)">'+ts.map(function(x){return tabBtn('cTab',x[0],coachPage===x[0],t(x[1]),x[0]==='list'&&un?un:0);}).join('')+'</nav>';}
function keyDate(k){var a=k.split('-');return new Date(+a[0],+a[1]-1,+a[2]);}
function dayItems(key){var d=keyDate(key), out=[];
 C.members.forEach(function(c){if(!c.m.active||!c.m.user_id)return;var tm=sessTime(c,d);
  if(tm)out.push({tm:tm,c:c,leave:c.leaves.indexOf(key)>=0,done:c.sessions.some(function(h){return h.kind==='coach'&&ymd(new Date(h.created_at))===key;})});
  actsOn(c,key).forEach(function(a){out.push({tm:a.tm,c:c,act:a.k,ct:a.ct,fast:a.fast,after:a.after,min:a.min});});
  tasks(c).forEach(function(k){if(k.d===key)out.push({tm:/^\d\d:\d\d$/.test(k.tm||'')?k.tm:'',c:c,task:k});});});
 return out.sort(function(a,b){return (a.tm||'99')<(b.tm||'99')?-1:(a.tm||'99')>(b.tm||'99')?1:0;});}
function calView(){
 var tdy=today();if(!calDay)calDay=tdy;var sel=keyDate(calDay), mon=new Date(sel.getFullYear(),sel.getMonth(),sel.getDate()-((sel.getDay()+6)%7)), wk=0, wl=0;
 var chips='';for(var i=0;i<7;i++){var d=new Date(mon.getFullYear(),mon.getMonth(),mon.getDate()+i), k=ymd(d), its=dayItems(k).filter(function(x){return !x.task&&!x.act;}), n=its.filter(function(x){return !x.leave;}).length, on=k===calDay;
  wk+=n;wl+=its.length-n;
  chips+='<button data-act="calDay" data-d="'+k+'" aria-pressed="'+on+'" aria-label="'+dayLabel(d)+', '+n+' '+t('calSess')+'" style="min-height:68px;border-radius:12px;background:'+(on?'var(--green)':'var(--card)')+';color:'+(on?'var(--on)':'var(--text)')+';display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;outline:'+(k===tdy&&!on?'1px solid var(--text)':'none')+'"><span style="font-size:11px;font-weight:600;opacity:.8">'+t('wd')[d.getDay()]+'</span><b class="num" style="font-size:17px">'+d.getDate()+'</b><span class="num" style="font-size:11px;font-weight:700;min-height:14px;color:'+(on?'var(--on)':'var(--green)')+'">'+(n?n:'')+'</span></button>';}
 var items=dayItems(calDay), sess=items.filter(function(x){return !x.task&&!x.act;}), nl=sess.filter(function(x){return x.leave;}).length;
 var rows=items.map(function(x){var c=x.c, nm=esc(nameOf(c));
  if(x.act)return '<button class="task" data-act="mOpen" data-id="'+c.m.id+'" style="width:100%;text-align:left;border-left:4px solid var(--gold)"><b class="num" style="width:56px;font-size:16px;color:var(--gold)">'+x.tm+'</b><span class="grow"><span style="display:block;font-weight:600">'+nm+'</span><span class="muted small">'+ICON[x.act]+' '+t('k_'+x.act)+actTail(x)+'</span></span></button>';
  if(x.task)return '<button class="task" data-act="mOpen" data-id="'+c.m.id+'" style="width:100%;text-align:left;border-left:4px solid var(--gold)"><b class="num" style="width:56px;font-size:16px;color:var(--gold)">'+(x.tm||'—')+'</b><span class="grow"><span style="display:block;font-weight:600">'+nm+'</span><span class="muted small">'+t('calTask')+': '+taskTitle(c,x.task)+'</span></span><span class="dot'+(isDone(c,x.task)?' on':'')+'"></span></button>';
  var col=x.leave?'var(--blue)':'var(--green)', left=leftOf(c), st=x.leave?'<span class="pill blue">'+t('lgL')+'</span>':x.done?'<span class="pill">✓ '+t('calDone')+'</span>':'';
  return '<div class="task" style="border-left:4px solid '+col+'"><button data-act="mOpen" data-id="'+c.m.id+'" style="display:flex;align-items:center;gap:12px;flex:1;min-width:0;background:none;text-align:left;color:inherit;min-height:48px"><b class="num" style="width:56px;font-size:18px;color:'+col+'">'+x.tm+'</b><span class="grow" style="min-width:0"><span style="display:block;font-weight:700;font-size:16px'+(x.leave?';text-decoration:line-through;color:var(--muted)':'')+'">'+nm+'</span><span class="muted small num">'+(left==null?t('mNoMonth'):left+' '+t('calLeft'))+'</span></span></button>'+st+
   (!x.leave&&!x.done&&calDay<=tdy?'<button class="btn primary" data-act="calLog" data-id="'+c.m.id+'">'+t('calLog')+'</button>':'')+'</div>';}).join('');
 return '<div class="scroll"><div class="row" style="align-items:flex-start"><div class="grow"><h1>'+t('calTitle')+'</h1><div class="muted small num">'+t('calWeekSum')+': '+wk+' '+t('calSess')+(wl?' · '+wl+' '+t('calLeaveN'):'')+'</div></div>'+menuBtn()+'</div>'+
  '<div class="row"><button class="btn" data-act="calPrev" aria-label="'+t('calPrevW')+'">‹</button><b class="grow" style="text-align:center">'+monthLabel(sel.getFullYear()*12+sel.getMonth())+'</b>'+(calDay!==tdy?'<button class="btn" data-act="calToday">'+t('calGoToday')+'</button>':'')+'<button class="btn" data-act="calNext" aria-label="'+t('calNextW')+'">›</button></div>'+
  '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px">'+chips+'</div>'+
  '<div class="row"><h2 class="grow">'+(calDay===tdy?t('calToday')+' · ':'')+dayLabel(sel)+'</h2><span class="muted small num">'+(sess.length-nl)+' '+t('calSess')+(nl?' · '+nl+' '+t('calLeaveN'):'')+'</span></div>'+
  (rows||'<div class="card muted">'+t('calNone')+'</div>')+'<div class="muted small">'+t('calHint')+'</div></div>'+coachTabs();
}
/* ---------- coach: backup file ---------- */
var BK_TABLES=[['members','created_at'],['member_months','member_id'],['programs','member_id'],['progress','member_id'],['sessions','created_at'],['leaves','session_day'],['messages','created_at'],['coach_library','coach_id']];
function bkLast(){try{var v=localStorage.getItem('kunaba-backup-at');return v&&!isNaN(Date.parse(v))?new Date(v):null;}catch(e){return null;}}
async function bkAll(tn,col){var out=[], from=0, part;do{part=await q(sb.from(tn).select('*').order(col,{ascending:true}).range(from,from+999))||[];out=out.concat(part);from+=1000;}while(part.length===1000&&from<200000);return out;}
// Two taps on purpose: phones only allow saving or sharing a file right after a tap, not after the data has been fetched.
var bkData=null;
async function backupDownload(){
 toast(t('bkWork'));var data={app:'Kunaba',kind:'backup',version:VERSION,made_at:new Date().toISOString(),coach_email:user&&user.email||'',tables:{}}, at='';
 try{for(var i=0;i<BK_TABLES.length;i++){at=BK_TABLES[i][0];data.tables[at]=await bkAll(at,BK_TABLES[i][1]);}}
 catch(e){if(window.console)console.error(e);toast(t('bkFail')+' ('+at+'): '+String(e&&e.message||e).slice(0,80));return;}
 bkData={name:'kunaba-backup-'+today()+'.json',text:JSON.stringify(data,null,1),n:data.tables.members.length};
 render(true);toast(t('bkReady'));
}
async function backupSave(){
 if(!bkData)return;var done=false, name=bkData.name, text=bkData.text;
 try{var f=new File([text],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})&&/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)){await navigator.share({files:[f],title:name});done=true;}}catch(e){if(e&&e.name==='AbortError')return;}
 if(!done){try{var url=URL.createObjectURL(new Blob([text],{type:'application/json'})), a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(url);},60000);done=true;}catch(e){}}
 if(!done){toast(t('bkSaveFail'));return;}
 try{localStorage.setItem('kunaba-backup-at',new Date().toISOString());}catch(e){}
 bkData=null;render(true);toast(t('bkOk'));
}
function backupCard(){var l=bkLast(), old=!l||Date.now()-l.getTime()>7*864e5;
 return '<div class="card"'+(old?' style="outline:1px solid var(--gold)"':'')+'><h2>'+t('bkT')+'</h2><div class="muted small" style="margin-top:8px">'+t('bkNote')+'</div>'+
  '<div class="num" style="margin-top:10px;font-weight:600;color:'+(old?'var(--gold)':'var(--green)')+'">'+(l?t('bkLast')+': '+ymd(l)+' '+hmOf(l)+(old?' · '+t('bkOld'):''):t('bkNever'))+'</div>'+
  (bkData?'<div class="num" style="margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--raise);border-left:4px solid var(--green);font-weight:600">'+esc(bkData.name)+' · '+bkData.n+' '+t('bkCount')+' · '+Math.max(1,Math.round(bkData.text.length/1024))+' KB</div><button class="btn primary wide" data-act="bkSave" style="margin-top:10px">'+t('bkSave')+'</button>':
   '<button class="btn primary wide" data-act="bkGet" style="margin-top:10px">'+t('bkBtn')+'</button>')+'<div class="muted small" style="margin-top:8px">'+t('bkPriv')+'</div></div>';
}
function packsCard(){var list=packDraft||PACKS;
 var rows=list.map(function(x,i){return '<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--raise)"><div class="row" style="align-items:flex-end;flex-wrap:wrap">'+
  '<label class="field" for="pc-n-'+i+'" style="width:92px">'+t('pcN')+'<input id="pc-n-'+i+'" type="number" inputmode="numeric" min="1" max="60" value="'+esc(x.n)+'" style="min-width:0"></label>'+
  '<label class="field grow" for="pc-p-'+i+'" style="min-width:130px">'+t('pcPrice')+'<input id="pc-p-'+i+'" type="number" inputmode="numeric" min="0" step="10000" value="'+esc(x.price)+'" style="min-width:0"></label>'+
  '<label class="field" for="pc-l-'+i+'" style="width:110px">'+t('pcLeaves')+'<input id="pc-l-'+i+'" type="number" inputmode="numeric" min="0" max="10" value="'+esc(x.leaves)+'" style="min-width:0"></label>'+
  '<button class="btn" type="button" data-act="pcDel" data-i="'+i+'" aria-label="'+t('pcDel')+'">−</button></div></div>';}).join('');
 return '<form class="card" data-form="packs" novalidate><h2>'+t('pcT')+'</h2><div class="muted small" style="margin-top:8px">'+t('pcNote')+'</div>'+rows+
  '<div class="row" style="margin-top:14px;flex-wrap:wrap"><button class="btn" type="button" data-act="pcAdd">'+t('pcAdd')+'</button><button class="btn primary" type="submit">'+t('pcSave')+'</button></div></form>';
}
function packsRead(){var list=packDraft||PACKS, out=[];for(var i=0;i<list.length;i++){var a=document.getElementById('pc-n-'+i), b=document.getElementById('pc-p-'+i), c=document.getElementById('pc-l-'+i);out.push({n:a?a.value:list[i].n,price:b?b.value:list[i].price,leaves:c?c.value:list[i].leaves});}return out;}
function moreView(){return '<div class="scroll"><div class="row" style="align-items:flex-start"><h1 class="grow">'+t('moreTitle')+'</h1>'+menuBtn()+'</div>'+incomeCard()+packsCard()+contestCard()+backupCard()+'</div>'+coachTabs();}

/* ---------- coach: monthly schedule ---------- */
var planYm=0, planDay=null, confirmClear=false, pCt='', pFast=false, pAfter=false, pMin='', pMulti=false, pSel=[], pKind='coach', pTime='';
// Remember what is typed in the panel before it is redrawn.
function pKeep(){var a=document.getElementById('p-ct'), b=document.getElementById('p-min'), d=document.getElementById('p-time');if(a)pCt=ctOk(a.value);if(b)pMin=b.value.trim();if(d&&/^\d\d:\d\d$/.test(d.value))pTime=d.value;}
function planView(){
 var c=cur, sc=c.prog.schedule, y=Math.floor(planYm/12), m=planYm%12, dim=new Date(y,m+1,0).getDate(), off=(new Date(y,m,1).getDay()+6)%7, today=ymd(new Date());
 var cells='';[1,2,3,4,5,6,0].forEach(function(w){cells+='<span class="hd">'+t('wd')[w]+'</span>';});
 for(var i=0;i<off;i++)cells+='<span></span>';
 for(var d=1;d<=dim;d++){var dt=new Date(y,m,d), key=ymd(dt), tm=sessTime(c,dt), lv=c.leaves.indexOf(key)>=0, sel=pMulti?pSel.indexOf(key)>=0:planDay===key;
  var bg=tm?(lv?'var(--blue)':'var(--green)'):'var(--raise)', fg=tm?'var(--on)':(key<today?'var(--muted)':'var(--text)');
  cells+='<button data-act="pDay" data-d="'+key+'" aria-pressed="'+sel+'" aria-label="'+(m+1)+'/'+d+(tm?', '+t('plHas')+' '+tm:'')+(actsOn(c,key).length?', '+actsOn(c,key).length+' '+t('plOther'):'')+'" style="min-height:48px;border-radius:10px;background:'+bg+';color:'+fg+';font-weight:700;font-size:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;outline:'+(sel?'3px solid var(--gold)':key===today?'1px solid var(--text)':'none')+'">'+d+(tm?'<span class="num" style="font-size:10px;font-weight:600">'+tm+'</span>':'')+(tm||actsOn(c,key).length?'<span aria-hidden="true" style="font-size:10px;line-height:1.1;display:flex;gap:1px">'+(tm?ICON.coach:'')+actsOn(c,key).map(function(a){return ICON[a.k];}).join('')+'</span>':'')+'</button>';}
 var mo=c.months.filter(function(x){return x.ym===planYm;})[0], cnt=monthCount(c,planYm);
 // The panel shows only what the chosen kind needs: cardio gets its type, minutes and fasted switch; anything but a coach session can go right after one.
 var pform=function(ptm0){var isC=pKind==='cardio', other=pKind!=='coach', noTime=other&&pAfter;
  return '<div class="dr-h" style="margin:16px 0 8px">'+t('plType')+'</div><input type="hidden" id="p-kind" value="'+pKind+'"><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+['coach'].concat(AKINDS).map(function(k){var on=k===pKind;return '<button class="btn" data-act="pKind" data-k="'+k+'" aria-pressed="'+on+'" style="display:flex;align-items:center;justify-content:center;gap:6px;padding:0 8px;'+(on?'background:var(--text);color:var(--bg)':'')+'">'+ICON[k]+'<span>'+t('lg_'+k)+'</span></button>';}).join('')+'</div>'+
   (isC?'<div class="row" style="margin-top:12px;align-items:flex-end"><label class="field grow" for="p-ct" style="min-width:0">'+t('ctLabel')+ctSelect('',pCt,'p-ct')+'</label><label class="field" for="p-min" style="width:104px">'+t('plMinShort')+'<input id="p-min" type="number" inputmode="numeric" min="5" max="180" step="5" placeholder="30" value="'+esc(pMin)+'" style="min-width:0"></label></div>'+
    '<button class="btn wide'+(pFast?' gold':'')+'" data-act="pFast" role="switch" aria-checked="'+pFast+'" style="margin-top:8px;min-height:44px;font-size:14px">'+(pFast?'✓ ':'')+t('fastBtn')+'</button>':'')+
   (other?'<button class="btn wide'+(pAfter?' gold':'')+'" data-act="pAfter" role="switch" aria-checked="'+pAfter+'" style="margin-top:8px;min-height:44px;font-size:14px">'+(pAfter?'✓ ':'')+t('aftBtn')+'</button>'+(pAfter?'<div class="muted small" style="margin-top:6px">'+t('aftHint')+'</div>':''):'')+
   '<div class="row" style="margin-top:12px;align-items:flex-end">'+(noTime?'':'<label class="field" for="p-time" style="width:124px">'+t('plTime')+'<input id="p-time" type="time" value="'+(pTime||ptm0||sc.time)+'" style="min-width:0"></label>')+'<button class="btn primary grow" data-act="pAdd" style="min-height:48px">'+t(other?'plAddAct':'plSetCoach')+'</button></div>'+(other?'<div class="muted small" style="margin-top:8px">'+t('plMaxActs')+'</div>':'');};
 var panel;
 if(pMulti)panel='<div class="card"><b class="num">'+pSel.length+' '+t('muSel')+'</b><div class="muted small num" style="margin-top:4px">'+(pSel.length?pSel.slice().sort().map(function(k){var a=k.split('-');return (+a[1])+'/'+(+a[2]);}).join(' · '):t('muNone'))+'</div>'+pform('')+
  '<div class="row" style="margin-top:10px;flex-wrap:wrap"><button class="btn" data-act="pDel">'+t('muDel')+'</button><button class="btn" data-act="muClear">'+t('muClear')+'</button></div></div>';
 else if(!planDay||planDay.slice(0,7)!==ymd(new Date(y,m,1)).slice(0,7))panel='<div class="card muted">'+t('plPick')+'</div>';
 else{var pd=planDay.split('-'), pdt=new Date(+pd[0],+pd[1]-1,+pd[2]), ptm=sessTime(c,pdt), onLv=c.leaves.indexOf(planDay)>=0, pacts=actsOn(c,planDay);
  var prow=function(col,tm,label,btns,below){return '<div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:var(--raise);border-left:4px solid '+col+'"><div class="row"><b class="num" style="width:52px;color:'+col+'">'+tm+'</b><span class="grow" style="font-weight:600">'+label+'</span>'+(below?'':btns)+'</div>'+(below?'<div class="row" style="margin-top:8px;flex-wrap:wrap">'+btns+'</div>':'')+'</div>';};
  var list=(ptm?prow(onLv?'var(--blue)':'var(--green)',ptm,ICON.coach+' '+t('k_coach')+(onLv?' · '+t('lgL'):''),'<button class="btn'+(onLv?'':' gold')+'" data-act="pLeave">'+(onLv?t('plLvDel'):t('plLvAdd'))+'</button><button class="btn" data-act="pDel">'+t('plDel')+'</button>',true):'')+
   pacts.map(function(a,ai){return prow('var(--gold)',a.after?'↳':a.tm,ICON[a.k]+' '+t('k_'+a.k)+actTail(a),'<button class="btn" data-act="paDel" data-i="'+ai+'" aria-label="'+t('plActDel')+': '+t('k_'+a.k)+'">−</button>');}).join('');
  panel='<div class="card"><b>'+dayLabel(pdt)+'</b><div class="muted small" style="margin-top:4px">'+t('plDayPlan')+'</div>'+(list||'<div class="muted small" style="margin-top:10px">'+t('plNone')+'</div>')+
   (ptm?'<div class="muted small" style="margin-top:8px">'+t('plLvNote')+'</div>':'')+
   pform(ptm)+'</div>';}
 var days=[1,2,3,4,5,6,0].map(function(w){var on=sc.days.indexOf(w)>=0;return '<button class="btn'+(on?' primary':'')+'" data-act="day" data-w="'+w+'" aria-pressed="'+on+'" style="padding:0 12px">'+t('wd')[w]+'</button>';}).join('');
 return '<div class="scroll"><div class="row"><button class="btn" data-act="mBackTo">'+t('backHome')+'</button><div class="grow"><div class="muted">'+esc(nameOf(c))+'</div><h1 style="font-size:20px">'+t('plTitle')+'</h1></div></div>'+
  '<div class="card"><div class="row"><button class="btn" data-act="pPrev" aria-label="'+t('plPrev')+'">‹</button><h2 class="grow" style="text-align:center">'+monthLabel(planYm)+'</h2><button class="btn" data-act="pNext" aria-label="'+t('plNext')+'">›</button></div>'+
  '<div class="num" style="margin-top:8px;text-align:center;font-weight:700;color:'+(mo&&cnt>mo.pack?'var(--gold)':'var(--green)')+'">'+t('plPlanned')+': '+cnt+(mo?' / '+mo.pack+' ('+t('plOf')+')':' · '+t('plNoPack'))+'</div>'+
  '<div class="cal num" style="margin-top:10px;gap:5px">'+cells+'</div><div class="muted small" style="margin-top:8px">'+iconLegend()+'</div><button class="btn wide'+(pMulti?' gold':'')+'" data-act="pMulti" role="switch" aria-checked="'+pMulti+'" style="margin-top:10px">'+(pMulti?'✓ ':'')+t('muBtn')+'</button><div class="muted small" style="margin-top:10px">'+(pMulti?t('muHint'):t('plHint'))+'</div></div>'+panel+
  '<div class="card"><h2>'+t('plFillT')+'</h2><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:10px">'+days+'</div><div style="margin-top:12px">'+field('b-time',t('bTime'),'<input id="b-time" type="time" value="'+sc.time+'">')+'</div>'+
  '<div class="muted small" style="margin-top:8px">'+t('plFillHint')+'</div><button class="btn primary" data-act="pFill" style="margin-top:10px">'+t('plFill')+'</button></div>'+
  '<button class="btn'+(confirmClear?' gold':'')+'" data-act="pClear">'+(confirmClear?t('plClear2'):t('plClear'))+'</button></div>';
}

/* ---------- contest ---------- */
function boardRows(){
 if(!board)return '<div class="card muted">'+t('loading')+'</div>';
 if(!board.length)return '<div class="card muted">'+t('lbEmpty')+'</div>';
 return board.map(function(r,i){var mine=role==='member'&&r.is_me;
  return '<div class="task'+(mine?' now':'')+'"><b class="num" style="width:28px;font-size:17px;color:'+(i<3?'var(--gold)':'var(--muted)')+'">'+(i+1)+'</b><div class="grow"><div style="font-weight:700">'+(mine?esc(nameOf(me))+' · '+t('lbYou'):esc(r.initial))+'</div><div class="muted small num">'+t('level')+' '+(Math.floor(r.points/300)+1)+' · '+Number(r.points).toLocaleString('en-US')+' '+t('pts')+'</div></div><b class="num" style="color:var(--green);font-size:17px">'+r.pct+'%</b></div>';}).join('');
}
function boardView(){return '<div class="scroll"><div><div class="muted">'+t('lbLive')+'</div><h1>'+(CONTEST.title?esc(CONTEST.title):t('lb'))+'</h1></div>'+boardRows()+'<div class="muted small">'+t('lbPrivacy')+'</div></div>'+tabs();}
function contestCard(){
 return '<form class="card" data-form="contest" novalidate style="display:flex;flex-direction:column;gap:10px"><div class="row"><h2 class="grow">'+t('lb')+'</h2><span class="pill'+(CONTEST.on?' gold':'')+'" style="'+(CONTEST.on?'':'background:var(--raise);color:var(--muted)')+'">'+(CONTEST.on?t('lbLive'):t('lbOffNow'))+'</span></div>'+
  (CONTEST.on?(CONTEST.title?'<b>'+esc(CONTEST.title)+'</b>':'')+(board?boardRows():''):field('lb-title',t('lbName'),'<input id="lb-title" type="text" maxlength="40" autocomplete="off">'))+
  '<div class="muted small">'+t('lbNote')+'</div><div class="row" style="flex-wrap:wrap">'+(CONTEST.on?'<button class="btn" type="button" data-act="lbSee">'+t('lbSee')+'</button>':'')+'<button class="btn'+(CONTEST.on?'':' gold')+'" type="submit">'+(CONTEST.on?t('lbOff'):t('lbOn'))+'</button></div></form>';
}

function scheduleCard(){
 var now=new Date(), end=now.getTime()+7*24*3600*1000, items=[];
 C.members.forEach(function(c){if(!c.m.active||!c.m.user_id)return;upcoming(c).forEach(function(d){if(d.getTime()<=end)items.push({d:d,c:c,leave:c.leaves.indexOf(ymd(d))>=0});});});
 items.sort(function(a,b){return a.d-b.d;});
 if(!items.length)return '<div class="card"><h2>'+t('scT')+'</h2><div class="muted small" style="margin-top:8px">'+t('scNone')+'</div></div>';
 var out='', last='';
 items.forEach(function(it){var key=ymd(it.d);if(key!==last){last=key;out+='<div class="muted small" style="margin-top:12px;font-weight:700;color:'+(key===ymd(now)?'var(--green)':'var(--soft)')+'">'+(key===ymd(now)?t('scToday')+' · ':'')+dayLabel(it.d)+'</div>';}
  out+='<div class="row" style="margin-top:8px"><b class="num" style="width:52px;color:'+(it.leave?'var(--blue)':'var(--green)')+'">'+p2(it.d.getHours())+':'+p2(it.d.getMinutes())+'</b><span class="grow"'+(it.leave?' style="color:var(--muted);text-decoration:line-through"':'')+'>'+esc(nameOf(it.c))+'</span>'+(it.leave?'<span class="pill blue">'+t('lgL')+'</span>':'')+'</div>';});
 return '<div class="card"><h2>'+t('scT')+'</h2>'+out+'</div>';
}
function money(n){return n.toLocaleString('en-US')+' ₮';}
function incomeCard(){
 var ym=nowYm(), paid=0, due=0, next=0, un=[];
 C.members.forEach(function(c){c.months.forEach(function(x){var v=rowPrice(x);if(x.ym===ym){if(x.paid)paid+=v;else{due+=v;un.push(esc(nameOf(c)));}}else if(x.ym===ym+1)next+=v;});});
 if(!paid&&!due&&!next)return '<div class="card"><h2>'+t('incT')+' · '+monthLabel(ym)+'</h2><div class="muted small" style="margin-top:8px">'+t('incNone')+'</div></div>';
 return '<div class="card"><h2>'+t('incT')+' · '+monthLabel(ym)+'</h2><div class="row" style="margin-top:10px;align-items:flex-start"><div class="grow"><div class="muted small">'+t('incPaid')+'</div><b class="num" style="font-size:18px;color:var(--green)">'+money(paid)+'</b></div><div class="grow"><div class="muted small">'+t('incDue')+'</div><b class="num" style="font-size:18px;color:var(--gold)">'+money(due)+'</b></div></div>'+
  (un.length?'<div class="muted small" style="margin-top:10px">'+t('incUnpaid')+': '+un.join(', ')+'</div>':'')+(next?'<div class="muted small num" style="margin-top:6px">'+t('incNext')+': '+money(next)+'</div>':'')+'<div class="muted small" style="margin-top:6px">'+t('incNote')+'</div></div>';
}

/* ---------- coach views ---------- */
function memberCard(c){
 var cm=curMonth(c), left=leftOf(c), pct=pctOf(c), col=pct>=50?'var(--green)':'var(--gold)', joined=!!c.m.user_id, lvU=lvUpcoming(c), lvN=lvNew(c).length;
 return '<div class="card"><div class="row">'+avatar(nameOf(c),40)+'<div class="grow" style="min-width:0"><b>'+esc(nameOf(c))+'</b><div class="muted small num">'+(joined?(cm?cm.pack+' '+t('sessions')+' · '+left+' '+t('cLeft'):t('mNoMonth')):t('cPending')+' · '+esc(c.m.invite_code))+'</div></div>'+
  (unread(c)?'<span class="pill gold num">'+t('chat')+' '+unread(c)+'</span>':'')+(joined?'<b class="num" style="color:'+col+'">'+pct+'%</b>':'')+'<button class="btn" data-act="mOpen" data-id="'+c.m.id+'">'+t('mOpen')+'</button></div>'+
  (joined?'<div class="bar" style="margin-top:10px"><i style="width:'+pct+'%;background:'+col+'"></i></div>':'')+
  (lvU.length?'<div class="row" style="margin-top:10px;padding:8px 10px;border-radius:10px;background:var(--raise);border-left:4px solid var(--blue)"><span class="grow small num"><b style="color:var(--blue)">'+t('lvReq')+':</b> '+lvU.map(function(d){return dayLabel(keyDate(d));}).join(' · ')+'</span>'+(lvN?'<span class="pill gold">'+t('lvNew')+'</span>':'')+'</div>':'')+'</div>';
}
var listOff=false;
// What the coach should look at today: sessions, unpaid packages, packages about to run out, members gone quiet.
function quietDays(c){var last=0;if(c.prAt){var a=Date.parse(c.prAt);if(a>last)last=a;}c.sessions.forEach(function(h){var b=Date.parse(h.created_at);if(b>last)last=b;});c.msgs.forEach(function(x){if(!x.from_coach){var d=Date.parse(x.created_at);if(d>last)last=d;}});
 return last?Math.floor((Date.now()-last)/864e5):-1;}
function overviewCard(){
 var act=C.members.filter(function(c){return c.m.active&&c.m.user_id;});if(!act.length)return '';
 var td=today(), its=dayItems(td).filter(function(x){return !x.task&&!x.act;}).sort(function(a,b){return a.tm<b.tm?-1:1;}), nowHm=hmOf(new Date());
 var live=its.filter(function(x){return !x.leave;}), nx=live.filter(function(x){return !x.done&&x.tm>=nowHm;})[0];
 var who=function(c,extra){return '<button class="btn" data-act="mOpen" data-id="'+c.m.id+'" style="height:auto;min-height:40px;padding:6px 12px;text-align:left"><span style="font-weight:600">'+esc(nameOf(c))+'</span>'+(extra?'<span class="muted small num" style="margin-left:6px">'+extra+'</span>':'')+'</button>';};
 var block=function(col,title,inner){return '<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--raise)"><div class="small" style="font-weight:700;color:'+col+'">'+title+'</div><div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">'+inner+'</div></div>';};
 var pay=act.filter(function(c){var m=curMonth(c);return m&&!m.paid;}), end=act.filter(function(c){var l=leftOf(c);return l!=null&&l<=2;}), quiet=act.map(function(c){return{c:c,d:quietDays(c)};}).filter(function(x){return x.d<0||x.d>=5;}).sort(function(a,b){return (b.d<0?9999:b.d)-(a.d<0?9999:a.d);});
 var head='<div class="row"><div class="grow"><div class="muted small">'+t('ovSess')+'</div><b class="num" style="font-size:22px;color:var(--green)">'+live.length+'</b>'+
   (its.length?'<span class="muted small num" style="margin-left:8px">'+live.filter(function(x){return x.done;}).length+' '+t('ovDoneN')+(its.length>live.length?' · '+(its.length-live.length)+' '+t('ovLeaveN'):'')+'</span>':'')+
   '<div class="small" style="margin-top:4px">'+(nx?t('ovNext')+': <b class="num">'+nx.tm+'</b> · '+esc(nameOf(nx.c)):live.length?'':'<span class="muted">'+t('ovNoSess')+'</span>')+'</div></div>'+
   '<button class="btn" data-act="cTab" data-v="cal">'+t('ovSee')+'</button></div>';
 var body=(pay.length?block('var(--gold)',t('ovPay')+' · '+pay.length,pay.map(function(c){var m=curMonth(c);return who(c,money(rowPrice(m)));}).join('')):'')+
  (end.length?block('var(--blue)',t('ovEnd')+' · '+end.length,end.map(function(c){return who(c,leftOf(c)+' '+t('ovLeft'));}).join('')):'')+
  (quiet.length?block('var(--muted)',t('ovQuiet')+' · '+quiet.length,quiet.map(function(x){return who(x.c,x.d<0?t('ovNever'):x.d+' '+t('ovDays'));}).join('')):'');
 return '<div class="card"><h2>'+t('ovT')+'</h2><div style="margin-top:10px">'+head+'</div>'+(body||'<div class="muted small" style="margin-top:12px;padding-top:12px;border-top:1px solid var(--raise)">'+t('ovAllGood')+'</div>')+'</div>';
}
function coachList(){
 var act=C.members.filter(function(c){return c.m.active;}), off=C.members.filter(function(c){return !c.m.active;});
 var pending=act.filter(function(c){return !c.m.user_id;}).length;
 act.sort(function(a,b){return pctOf(b)-pctOf(a)||points(b)-points(a);});
 var form=addOpen?'<form class="card" data-form="addMember" novalidate style="display:flex;flex-direction:column;gap:12px">'+
  field('am-name',t('cName'),'<input id="am-name" type="text" maxlength="30" autocomplete="off">')+
  field('am-email',t('email'),'<input id="am-email" type="email" inputmode="email" autocomplete="off">')+
  field('am-pack',t('cPack'),'<select id="am-pack">'+packOpts(0)+'</select>')+
  errLine(addErr)+'<button class="btn primary" type="submit">'+t('cSend')+'</button></form>':'';
 return '<div class="scroll"><div class="row" style="align-items:flex-start"><div class="grow"><h1>'+t('cTitle')+' · '+act.length+'</h1><div class="muted small num">'+(act.length-pending)+' '+t('cActive')+' · '+pending+' '+t('cWaiting')+'</div></div>'+menuBtn()+'</div>'+
  (addOpen||listOff?'':overviewCard())+'<button class="btn '+(addOpen?'':'primary ')+'wide" data-act="addToggle">'+(addOpen?t('cClose'):t('cAdd'))+'</button>'+form+
  '<div class="row" role="tablist" style="gap:8px"><button class="btn grow'+(listOff?'':' primary')+'" data-act="lsTab" data-v="on" role="tab" aria-selected="'+!listOff+'">'+t('lsOn')+' · '+act.length+'</button><button class="btn grow'+(listOff?' primary':'')+'" data-act="lsTab" data-v="off" role="tab" aria-selected="'+listOff+'">'+t('lsOff')+' · '+off.length+'</button></div>'+
  (listOff?(off.length?'<div class="muted small">'+t('lsOffNote')+'</div>'+off.map(memberCard).join(''):'<div class="card muted">'+t('lsOffNone')+'</div>'):
   (act.length?act.map(memberCard).join(''):'<div class="card muted">'+t('mNone')+'</div>'))+
  '</div>'+coachTabs();
}
function leftFixCard(c){
 if(!c.m.user_id||!curMonth(c))return '';var adj=c.prog.adjust[adjKey(c)]||0;
 return '<form data-form="leftFix" novalidate style="display:flex;flex-direction:column;gap:10px"><div class="row" style="align-items:flex-end"><label class="field grow" for="lf-n">'+t('lfLabel')+'<input id="lf-n" type="number" inputmode="numeric" min="0" max="60" value="'+leftOf(c)+'"></label><button class="btn primary" type="submit">'+t('lfSave')+'</button></div>'+
  (adj?'<div class="row"><span class="grow muted small num">'+t('lfNote')+': '+(adj>0?'+':'−')+Math.abs(adj)+'</span><button class="btn" type="button" data-act="lfReset">'+t('lfReset')+'</button></div>':'')+'<div class="muted small">'+t('lfHint')+'</div></form>';
}
var pkForm='';
function memberPage(){
 var c=cur, joined=!!c.m.user_id, cm=curMonth(c), last=c.months[c.months.length-1], nextYm=last?last.ym+1:nowYm();
 var ms=c.months.slice().sort(function(a,b){return b.ym-a.ym;}).map(function(x){var act=cm&&cm.ym===x.ym, lk='min-height:40px;padding:0 4px;font-size:14px';return '<div style="margin-top:10px;padding:12px;border-radius:12px;background:var(--raise)'+(act?';outline:1px solid var(--green)':'')+'"><div class="row"><div class="grow" style="min-width:0"><b>'+monthLabel(x.ym)+'</b><div class="muted small num">'+x.pack+' '+t('sessions')+' · '+price(x)+'</div>'+(act?'<div class="small" style="color:var(--green);margin-top:2px">✓ '+t('pkUsing')+'</div>':'')+'</div><span class="pill'+(x.paid?'':' gold')+'">'+(x.paid?t('cPaid'):t('cUnpaid'))+'</span></div>'+
  '<div class="row" style="flex-wrap:wrap;margin-top:6px;gap:4px 14px">'+(x.paid?'<button class="link" data-act="togglePaid" data-ym="'+x.ym+'" style="'+lk+'">'+t('cMarkUnpaid')+'</button>':'<button class="btn primary" data-act="togglePaid" data-ym="'+x.ym+'" style="min-height:40px">'+t('cMarkPaid')+'</button>')+(act?'':'<button class="link" data-act="pkUse" data-ym="'+x.ym+'" style="'+lk+'">'+t('pkUse')+'</button>')+
  '<button class="link" data-act="pkDel" data-ym="'+x.ym+'" style="'+lk+';color:'+(confirmMonth===x.ym?'var(--gold)':'var(--muted)')+'">'+(confirmMonth===x.ym?t('pkDel2'):t('pkDel'))+'</button></div></div>';}).join('');
 var have={}, opts='';c.months.forEach(function(x){have[x.ym]=1;});for(var oy=nowYm()-6;oy<=nowYm()+11;oy++)if(!have[oy])opts+='<option value="'+oy+'"'+(oy===(have[nowYm()]?nextYm:nowYm())?' selected':'')+'>'+monthLabel(oy)+'</option>';
 var head=joined?'<div class="card"><div class="row"><div class="grow"><b>'+(cm?cm.pack+' '+t('sessions')+' · '+leftOf(c)+' '+t('cLeft'):t('mNoMonth'))+'</b><div class="muted small num">'+attended(c)+' '+t('attended')+' · '+t('leave')+' '+leavesUsed(c)+' / '+leaveMax(c,nowYm())+' · '+points(c).toLocaleString('en-US')+' '+t('pts')+'</div></div><b class="num" style="color:var(--green)">'+pctOf(c)+'%</b></div></div>':
  '<div class="card" style="background:var(--gold-bg)"><span class="muted small">'+t('code')+'</span><div class="num" style="font-size:24px;font-weight:800;letter-spacing:.08em">'+esc(c.m.invite_code)+'</div><div class="muted small" style="margin-top:8px">'+t('mCodeNote')+'</div></div>';
 var IC={builder:'<path d="M4 7h3M4 12h3M4 17h3M10 7h10M10 12h10M10 17h10"/>',plan:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',meal:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/>',measure:'<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M8 8h3M8 12h4M8 16h3"/>',cChat:'<path d="M5 6h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-8l-4 3v-3H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"/>'};
 var nav=function(act,title,sub,badge){return '<button class="nav-row" data-act="'+act+'"><span class="nav-ic" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+IC[act]+'</svg></span><span class="grow" style="min-width:0"><b style="display:block">'+title+'</b><span class="muted small num">'+sub+'</span></span>'+(badge||'')+'<span class="muted" aria-hidden="true" style="font-size:20px">›</span></button>';};
 var sec=function(k,title,sum,body){var on=!!secOpen[k];return '<div class="card" style="padding:0"><button class="sec-h" data-act="sec" data-k="'+k+'" aria-expanded="'+on+'"><span class="grow" style="min-width:0"><b style="display:block">'+title+'</b>'+(sum?'<span class="muted small num">'+sum+'</span>':'')+'</span><span class="muted small" style="flex:none">'+(on?t('secHide')+' ▴':t('secShow')+' ▾')+'</span></button>'+(on?'<div style="padding:0 16px 16px">'+body+'</div>':'')+'</div>';};
 var ts=tasks(c), nActs=0, ymPre=today().slice(0,7), ms0=c.prog.measures, un=unread(c);Object.keys(c.prog.schedule.acts).forEach(function(k){if(k.slice(0,7)===ymPre)nActs+=c.prog.schedule.acts[k].length;});
 var navCard='<div class="card" style="padding:4px 16px"><div class="dr-h" style="margin:12px 0 4px">'+t('nvT')+'</div>'+
  nav('builder',t('bOpen'),ts.length?ts.length+' '+t('nvTasks')+' · '+pctOf(c)+'%':t('nvNoTasks'))+
  nav('plan',t('plOpen'),monthCount(c,nowYm())+' '+t('calSess')+' '+t('nvPlanned')+(nActs?' · '+nActs+' '+t('nvOther'):''))+
  nav('meal',t('mlOpen'),c.prog.meal.plan.length?c.prog.meal.plan.length+' '+t('mlCount'):t('nvNoMeal'))+
  nav('measure',t('mOpenMs'),ms0.length?t('nvLastMs')+': '+esc(ms0[ms0.length-1].d):t('nvNoMs'))+
  (joined?nav('cChat',t('chat'),un?un+' '+t('nvNew'):c.msgs.length?c.msgs.length+' '+t('nvMsgs'):t('nvNoMsgs'),un?'<span class="pill gold num">'+un+'</span>':''):'')+'</div>';
 var selYm=pkSel>=nowYm()-6&&pkSel<=nowYm()+1?pkSel:(cm?cm.ym:nowYm()), selRow=monthRow(c,selYm), mopts='';
 for(var py=nowYm()+1;py>=nowYm()-6;py--){var pr0=monthRow(c,py);mopts+='<option value="'+py+'"'+(py===selYm?' selected':'')+'>'+monthLabel(py)+(pr0?' · '+pr0.pack+' '+t('sessions')+' · '+(pr0.paid?t('cPaid'):t('cUnpaid')):'')+'</option>';}
 var setForm='<form data-form="pkSet" novalidate style="display:flex;flex-direction:column;gap:10px;margin-top:10px;padding:12px;border-radius:12px;background:var(--raise)"><b>'+t('pkSetT')+'</b>'+
  field('pk-ym',t('pkMonth'),'<select id="pk-ym" style="background:var(--card)">'+mopts+'</select>')+
  field('pk-pack',t('cPack'),'<select id="pk-pack" style="background:var(--card)">'+packOpts(selRow?selRow.pack:0)+'</select>')+
  '<label class="check" for="pk-paid"><input id="pk-paid" type="checkbox"'+(!selRow||selRow.paid?' checked':'')+'>'+t('pkPaidQ')+'</label><button class="btn primary" type="submit">'+t('pkSave')+'</button><div class="muted small">'+t('pkSetHint')+'</div></form>';
 var addForm=c.months.length>=12?'<div class="muted small" style="margin-top:12px">'+t('pkFull')+'</div>':'<form data-form="addMonth" style="display:flex;flex-direction:column;gap:10px;margin-top:10px;padding:12px;border-radius:12px;background:var(--raise)"><b>'+t('cAddMonth')+'</b>'+
  field('mo-ym',t('pkPick'),'<select id="mo-ym" style="background:var(--card)">'+opts+'</select>')+field('mo-pack',t('cPack'),'<select id="mo-pack" style="background:var(--card)">'+packOpts(0)+'</select>')+
  '<label class="check" for="mo-paid"><input id="mo-paid" type="checkbox" checked>'+t('cPaidNow')+'</label><button class="btn primary" type="submit">'+t('cAddMonth')+'</button></form>';
 // Both forms stay folded: the list of months is what the coach comes here to see.
 var payBody='<div class="row" style="gap:8px"><button class="btn'+(pkForm==='add'?'':' primary')+' grow" data-act="pkForm" data-k="add" aria-expanded="'+(pkForm==='add')+'">'+(pkForm==='add'?t('secHide'):'+ '+t('cAddMonth'))+'</button><button class="btn" data-act="pkForm" data-k="set" aria-expanded="'+(pkForm==='set')+'">'+(pkForm==='set'?t('secHide'):t('pkFix'))+'</button></div>'+
  (pkForm==='add'?addForm:pkForm==='set'?setForm:'')+(ms||'<div class="muted small" style="margin-top:12px">'+t('mNoMonth')+'</div>')+'<div class="muted small" style="margin-top:10px">'+t('pkNote')+'</div>';
 var unpaid=c.months.filter(function(x){return !x.paid;}).length, lf=leftFixCard(c), bc=bodyCard(c);
 return '<div class="scroll"><div class="row"><button class="btn" data-act="cBack">'+t('mBack')+'</button>'+avatar(nameOf(c),44)+'<div class="grow" style="min-width:0"><h1 style="font-size:20px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(nameOf(c))+'</h1><div class="muted small">'+esc(c.m.email)+(c.pr.profile.phone?' · '+esc(c.pr.profile.phone):'')+'</div></div></div>'+head+
  (joined?'<button class="btn primary wide" data-act="session">'+t('nvLog')+'</button>':'')+navCard+
  sec('pay',t('secPay'),c.months.length?(cm?monthLabel(cm.ym)+' · ':'')+(unpaid?unpaid+' '+t('cUnpaid').toLowerCase():t('cPaid')):t('mNoMonth'),payBody)+
  (lf?sec('left',t('secLeft'),leftOf(c)+' '+t('cLeft'),lf):'')+
  (bc?sec('body',t('secBody'),ms0.length+' · '+esc(ms0[ms0.length-1].d),bc):'')+
  (joined?sec('chart',t('secChart'),'',progressCard(c,true)):'')+
  sec('leaves',t('secLeaves'),String(c.leaves.length),c.leaves.length?'<div class="muted small num">'+c.leaves.slice().sort().map(esc).join(' · ')+'</div>':'<div class="muted small">'+t('secNone')+'</div>')+
  sec('hist',t('secHist'),c.sessions.length+' '+t('hCount'),c.sessions.length?'<div style="display:flex;flex-direction:column;gap:12px">'+historyList(c)+'</div>':'<div class="muted small">'+t('secNone')+'</div>')+
  '<div class="row" style="flex-wrap:wrap;margin-top:8px">'+(joined?'<button class="btn" data-act="mActive">'+(c.m.active?t('mOff'):t('mOn'))+'</button>':'<button class="btn'+(confirmDel?' gold':'')+'" data-act="mDel">'+(confirmDel?t('mDel2'):t('mDel'))+'</button>')+'</div></div>';
}
var bWhen={};
function builderView(){
 var c=cur, ts=tasks(c);
 var rows=ts.map(function(k,i){var title=k.type==='c'?t('cardio')+cardioTail(k)+' · '+k.min+' '+t('min'):t('workout')+' '+wNum(c,k)+' · '+(isLed(k)?t('withCoach'):t(k.focus)+' · '+k.ex.length+' '+t('exercises'));
  var open=!!bWhen[k.id], has=!!taskDate(k), ic=k.type==='c'?ICON.cardio:isLed(k)?ICON.coach:ICON.solo;
  return '<div class="task"><span class="dot'+(isDone(c,k)?' on':'')+'"></span><div class="grow" style="font-weight:600;min-width:0">'+ic+' '+title+'</div>'+
   (k.type==='c'?'<input type="number" inputmode="numeric" min="1" max="300" aria-label="'+t('bCardioMin')+'" data-f="min" data-i="'+i+'" value="'+k.min+'">':'<button class="btn" data-act="tEdit" data-id="'+k.id+'">'+t('bEdit')+'</button>')+
   '<button class="btn" data-act="tDel" data-id="'+k.id+'" aria-label="'+t('bRemove')+'">−</button>'+
   (k.type==='c'?'<div class="row" style="flex-basis:100%;align-items:flex-end"><label class="field grow" for="tc-'+i+'" style="min-width:0">'+t('ctLabel')+ctSelect('data-ct="'+i+'"',k.ct,'tc-'+i)+'</label><button class="btn'+(k.fast?' gold':'')+'" data-act="tFast" data-id="'+k.id+'" role="switch" aria-checked="'+!!k.fast+'" aria-label="'+t('fastBtn')+'">'+(k.fast?'✓ ':'')+t('fastShort')+'</button></div>':'')+
   '<button class="link" data-act="tWhen" data-i="'+i+'" data-id="'+k.id+'" aria-expanded="'+open+'" style="flex-basis:100%;text-align:left;min-height:36px;padding:0;color:'+(has?'var(--gold)':'var(--muted)')+'">'+(has?taskWhen(k):'+ '+t('tkSet'))+(open?' ▴':' ▾')+'</button>'+
   (open?'<div class="row" style="flex-basis:100%;align-items:flex-end"><label class="field grow" for="td-'+i+'">'+t('tkDate')+'<input id="td-'+i+'" type="date" data-td="'+i+'" value="'+(has?k.d:'')+'" style="min-width:0"></label><label class="field" for="tt-'+i+'" style="width:112px">'+t('tkTime')+'<input id="tt-'+i+'" type="time" data-tt="'+i+'" value="'+(/^\d\d:\d\d$/.test(k.tm||'')?k.tm:'')+'" style="min-width:0"></label></div>':'')+'</div>';}).join('');
 return '<div class="scroll"><div class="row"><button class="btn" data-act="mBackTo">'+t('backHome')+'</button><div class="grow"><div class="muted">'+esc(nameOf(c))+'</div><h1 style="font-size:20px">'+t('bTitle')+'</h1></div></div>'+
  '<div class="card row"><div class="grow"><b>'+t('plOpen')+'</b><div class="muted small num">'+t('plSummary')+': '+monthCount(c,nowYm())+'</div></div><button class="btn primary" data-act="plan">'+t('plOpen')+'</button></div>'+
  '<h2>'+t('bTasks')+' · '+ts.length+'</h2>'+(rows||'<div class="card muted">'+t('bNoTasks')+'</div>')+
  '<div class="row"><button class="btn primary" data-act="tAddW">'+t('bAddW')+'</button><button class="btn" data-act="tAddC">'+t('bAddC')+'</button></div>'+
  '<div class="card row"><div class="grow"><b>'+t('mlOpen')+'</b><div class="muted small num">'+c.prog.meal.plan.length+' '+t('mlCount')+'</div></div><button class="btn primary" data-act="meal">'+t('mlOpen')+'</button></div>'+
  '<div class="card"><div class="muted small">'+t('bWeekNote')+'</div><button class="btn'+(confirmWeek?' gold':'')+'" data-act="week" style="margin-top:10px">'+(confirmWeek?t('bWeek2'):t('bWeek'))+'</button></div></div>';
}
function numField(i,f,label,v){var id='ex-'+i+'-'+f;return '<label class="field grow" for="'+id+'">'+label+'<input id="'+id+'" type="number" inputmode="decimal" min="0" data-i="'+i+'" data-f="'+f+'" data-d="1" value="'+v+'"></label>';}
function taskView(){
 var c=cur, k=taskById(c,taskId);if(!k){coachPage='builder';return builderView();}
 var shown=!k.hide;
 var sel=k.ex.map(function(e,i){return '<div class="card"><div class="row"><b class="grow">'+exName(e.k)+'</b><button class="btn" data-act="exDel" data-i="'+i+'">'+t('bRemove')+'</button></div><div class="row" style="margin-top:10px;align-items:flex-end">'+numField(i,'sets',t('bSets'),e.sets)+numField(i,'reps',t('bReps'),e.reps)+numField(i,'kg',t('bKg'),e.kg)+'</div></div>';}).join('');
 var foc=FOCUS.map(function(f){return '<option value="'+f+'"'+(k.focus===f?' selected':'')+'>'+t(f)+'</option>';}).join('');
 return '<div class="scroll"><div class="row"><button class="btn" data-act="tDone">'+t('backHome')+'</button><div class="grow" style="min-width:0"><div class="muted">'+esc(nameOf(c))+'</div><h1 style="font-size:20px">'+t('workout')+' '+wNum(c,k)+'</h1></div></div>'+
  field('b-focus',t('bFocus'),'<select id="b-focus">'+foc+'</select>')+
  '<div class="card row"><div class="grow"><b>'+t('bShow')+'</b><div class="muted small">'+t('bShowHint')+'</div></div><button class="btn'+(shown?' primary':'')+'" data-act="toggleHide" role="switch" aria-checked="'+shown+'">'+(shown?t('bOn'):t('bOff'))+'</button></div>'+
  '<h2>'+t('bSel')+' · '+k.ex.length+'</h2>'+(sel||'<div class="card muted">'+t('bEmpty')+'</div>')+
  '<h2>'+t('bLib')+'</h2>'+catBtns()+libGrid(k.ex,'exAdd')+libAddForm()+renameCard()+
  field('b-note',t('bNote'),'<textarea id="b-note" maxlength="300">'+esc(k.note||'')+'</textarea>')+
  '<button class="btn primary wide" data-act="tDone">'+t('bSave')+'</button></div>';
}
function draftKey(){return 'kunaba-draft-'+cur.m.id;}
function loadDraft(){draft=[];draftNote='';try{var o=JSON.parse(localStorage.getItem(draftKey())||'null');if(o&&Array.isArray(o.items)){draft=o.items;draftNote=o.note||'';}}catch(e){}}
function saveDraft(){try{localStorage.setItem(draftKey(),JSON.stringify({items:draft,note:draftNote}));}catch(e){}}
function sessionView(){
 var c=cur;
 var sel=draft.map(function(e,i){
  var rows=e.sets.map(function(st,j){var lab=t('set')+' '+(j+1);
   return '<div class="row" style="margin-top:8px"><b class="num" style="width:52px">'+lab+'</b>'+
    '<input id="ds-'+i+'-'+j+'-kg" type="number" inputmode="decimal" min="0" aria-label="'+lab+', '+t('bKg')+'" data-d="2" data-i="'+i+'" data-j="'+j+'" data-f="kg" value="'+st.kg+'" style="flex:1;min-width:0">'+
    '<input id="ds-'+i+'-'+j+'-reps" type="number" inputmode="numeric" min="1" aria-label="'+lab+', '+t('bReps')+'" data-d="2" data-i="'+i+'" data-j="'+j+'" data-f="reps" value="'+st.reps+'" style="flex:1;min-width:0">'+
    '<button class="btn" data-act="sDel" data-i="'+i+'" data-j="'+j+'" aria-label="'+lab+': '+t('sDelSet')+'"'+(e.sets.length<2?' disabled':'')+'>−</button></div>';}).join('');
  return '<div class="card"><div class="row"><b class="grow">'+exName(e.k)+'</b><button class="btn" data-act="dDel" data-i="'+i+'">'+t('bRemove')+'</button></div>'+
   '<div class="row muted small" style="margin-top:10px"><span style="width:52px"></span><span style="flex:1">'+t('sKg')+'</span><span style="flex:1">'+t('sReps')+'</span><span style="width:44px"></span></div>'+rows+
   '<button class="btn" data-act="sAdd" data-i="'+i+'" style="margin-top:10px"'+(e.sets.length>=10?' disabled':'')+'>'+t('sAddSet')+'</button></div>';}).join('');
 return '<div class="scroll"><div class="row"><button class="btn" data-act="mBackTo">'+t('backHome')+'</button><div class="grow" style="min-width:0"><div class="muted">'+esc(nameOf(c))+' · '+dayLabel(new Date())+'</div><h1 style="font-size:20px">'+t('sTitle')+'</h1></div></div><div class="muted small">'+t('sHint')+'</div>'+
  '<h2>'+t('sDone')+' · '+draft.length+'</h2>'+(sel||'<div class="card muted">'+t('bEmpty')+'</div>')+
  '<button class="btn" data-act="dCopy">'+t('sCopy')+'</button>'+
  '<h2>'+t('bLib')+'</h2>'+catBtns()+libGrid(draft,'dAdd')+libAddForm()+renameCard()+
  field('s-note',t('sNote'),'<textarea id="s-note" maxlength="300">'+esc(draftNote)+'</textarea>')+
  '<button class="btn primary wide" data-act="dFinish">'+t('sFinish')+'</button></div>';
}

/* ---------- render ---------- */
function centered(inner){return '<div class="scroll" style="align-items:center;justify-content:center;gap:18px">'+inner+'</div>';}
function render(keepScroll){
 var sc=app.querySelector('.scroll'), top=keepScroll&&sc?sc.scrollTop:0, h, ae=document.activeElement, typing=ae&&ae.id==='ch-in';
 document.documentElement.lang=lang;
 app.classList.toggle('enter',!keepScroll); // new screens ease in; in-place updates do not move
 if(phase==='loading')h=centered(logo()+'<div class="muted">'+t('loading')+'</div>');
 else if(phase==='error')h=centered(logo()+'<div class="muted" style="text-align:center">'+t('errNet')+'</div><button class="btn primary" data-act="retry">'+t('retry')+'</button><button class="btn" data-act="logout">'+t('logout')+'</button>');
 else if(phase==='newpass')h=newPassView();
 else if(phase==='auth')h=su?signupView():loginView();
 else if(phase==='claim')h=claimView();
 else if(phase==='lock')h='<div class="scroll" style="align-items:center;gap:18px;padding-top:28px">'+keypad(t('pinEnter'),t('pinNote'))+'<button class="link" data-act="logout">'+t('pinForgot')+'</button></div>';
 else if(intro!=null&&phase==='app'&&role==='member')h=introView();
 else if(acct&&phase==='app')h=accountView();
 else if(role==='coach')h=coachPage==='member'&&cur?memberPage():coachPage==='builder'&&cur?builderView():coachPage==='task'&&cur?taskView():coachPage==='session'&&cur?sessionView():coachPage==='measure'&&cur?measureView():coachPage==='chat'&&cur?coachChatView():coachPage==='plan'&&cur?planView():coachPage==='meal'&&cur?mealView():coachPage==='cal'?calView():coachPage==='more'?moreView():coachList();
 else h=view==='summary'?summaryView():view==='workout'?workoutView():view==='schedule'?scheduleView():view==='history'?historyView():view==='board'&&CONTEST.on?boardView():view==='chat'?chatView():view==='meals'?mealsView():homeView();
 app.innerHTML=h+drawer();
 sc=app.querySelector('.scroll');if(sc)sc.scrollTop=sc.getAttribute('data-chat')?sc.scrollHeight:top;
 if(typing){var ci=document.getElementById('ch-in');if(ci){ci.focus();try{ci.setSelectionRange(ci.value.length,ci.value.length);}catch(e){}}}
}

/* ---------- actions ---------- */
function newId(p){return p+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);}
async function click(b){
 var act=b.getAttribute('data-act'), c=cur, k, i, j;
 if(act==='menu'){menuOpen=true;render(true);var fb=app.querySelector('.drawer button');if(fb)fb.focus();return;}
 if(act==='menuClose'){menuOpen=false;render(true);return;}
 if(act==='theme'){var tv=b.getAttribute('data-v');theme=tv==='light'||tv==='auto'?tv:'dark';try{localStorage.setItem('kunaba-theme',theme);}catch(e){}applyTheme();render(true);return;}
 if(menuOpen&&b.closest('.drawer'))menuOpen=false;
 if(act==='lang'){lang=lang==='mn'?'en':'mn';try{localStorage.setItem('kunaba-lang',lang);}catch(e){}render(true);}
 else if(act==='forgot'){var le=document.getElementById('li-email'), lv=le?le.value:'';forgot=!forgot;fgSent=false;render(true);le=document.getElementById('li-email');if(le)le.value=lv;var fe=document.getElementById('fg-email');if(fe&&okEmail(lv.trim()))fe.value=lv.trim();}
 else if(act==='fgSend'){var fg=document.getElementById('fg-email'), fv=fg?fg.value.trim().toLowerCase():'';if(!okEmail(fv)){toast(t('errEmail'));return;}
  var fr=null;try{fr=await sb.auth.resetPasswordForEmail(fv);}catch(e){fr={error:e};}
  if(fr&&fr.error&&/rate|limit|seconds|fetch|network|Failed/i.test(String(fr.error.message||''))){toast(/fetch|network|Failed/i.test(String(fr.error.message||''))?t('errNet'):t('fgWait'));return;}
  fgSent=true;authErr='';render(true);}
 else if(act==='cfResend'){var cr=null;try{cr=await sb.auth.resend({type:'signup',email:confirmSent});}catch(e){cr={error:e};}toast(cr&&cr.error?(/fetch|network|Failed/i.test(String(cr.error.message||''))?t('errNet'):t('fgWait')):t('cfResent'));}
 else if(act==='npCancel'){recovering=false;try{await sb.auth.signOut();}catch(e){}user=null;authErr='';phase='auth';render(false);}
 else if(act==='signup'){su={step:1,email:'',phone:'',code:'',name:'',gender:'m',goal:'g1',a1:false,a2:false,err:''};authErr='';render(false);}
 else if(act==='suBack'){if(su.step>1){su.step--;su.err='';}else su=null;render(false);}
 else if(act==='retry'){await enter(false);}
 else if(act==='logout'){try{await sb.auth.signOut();}catch(e){}coachHome='list';calDay=null;menuOpen=false;packDraft=null;PACKS=normPacks(null);user=null;role=null;me=null;C=null;cur=null;su=null;CONTEST={on:false,title:''};board=null;entry='';pinErr=false;pinStage=null;authErr='';claimErr='';view='home';coachPage='list';addOpen=false;acct=false;intro=null;phase='auth';render(false);}
 else if(act==='refresh'){await reload();render(true);}
 else if(act==='nOn'){await pushEnable();}
 else if(act==='nOff'){await pushDisable();}
 else if(act==='nTest'){var tr=null;try{tr=await sb.functions.invoke('reminders',{body:{test:true}});}catch(e){}toast(tr&&!tr.error&&tr.data&&tr.data.sent>0?t('nTestOk'):t('nTestNo'));}
 else if(act==='pinSet'){pinStage='new';entry='';render(true);}
 else if(act==='pinCancel'){pinStage=null;entry='';render(true);}
 else if(act==='pinOff'){try{localStorage.removeItem('kunaba-pin');}catch(e){}toast(t('pinRemoved'));render(true);}
 else if(act==='go'){view=b.getAttribute('data-v');openCardio=null;if(view==='chat'){chatDraft='';render(false);await markRead(me);render(true);}else if(view==='board'){board=null;render(false);board=await q(sb.rpc('leaderboard'))||[];render(true);}else render(false);}
 else if(act==='lbSee'){board=await q(sb.rpc('leaderboard'))||[];render(true);}
 /* member */
 else if(act==='open'){taskId=b.getAttribute('data-id');view='workout';render(false);}
 else if(act==='cardio'){var id=b.getAttribute('data-id');openCardio=openCardio===id?null:id;render(true);}
 else if(act==='set'){k=taskById(me,taskId);if(!k||isDone(me,k))return;var log=logOf(me,k,true), l=log[k.ex[+b.getAttribute('data-i')].k][+b.getAttribute('data-j')];l.done=!l.done;render(true);await saveProgress(me);}
 else if(act==='finish'){k=taskById(me,taskId);if(!k||isDone(me,k))return;var lg=logOf(me,k,true);
  if(!k.ex.every(function(e){return lg[e.k].every(function(x){return x.done;});}))return;
  var items=k.ex.map(function(e){return{k:e.k,sets:lg[e.k].map(function(x){return{kg:x.kg,reps:x.reps};})};});
  var row=await q(sb.from('sessions').insert({member_id:me.m.id,kind:'solo',items:items,note:''}).select().single());
  me.sessions.unshift(row);var s=wstate(me,k.id);s.done=true;me.pr.points+=50;await saveProgress(me);summaryId=row.id;view='summary';render(false);}
 else if(act==='leave'){
  if(+b.getAttribute('data-ts')-Date.now()<24*3600*1000){toast(t('late'));return;}
  var day=b.getAttribute('data-id'), dparts=day.split('-');
  if(leavesIn(me,day.slice(0,7))>=leaveMax(me,(+dparts[0])*12+(+dparts[1])-1)){toast(t('noLeave'));return;}
 await q(sb.from('leaves').insert({member_id:me.m.id,session_day:day}));me.leaves.push(day);render(true);toast(t('leaveOk'));}
 else if(act==='unleave'){var dy=b.getAttribute('data-id');await q(sb.from('leaves').delete().eq('member_id',me.m.id).eq('session_day',dy));me.leaves=me.leaves.filter(function(x){return x!==dy;});render(true);toast(t('leaveOff'));}
 /* coach: navigation */
 else if(act==='inNext'){if(intro!=null)intro=Math.min(3,intro+1);render(false);}
 else if(act==='inBack'){if(intro!=null)intro=Math.max(0,intro-1);render(false);}
 else if(act==='inSkip'){introDone();render(false);}
 else if(act==='inOpen'){intro=0;render(false);}
 else if(act==='inPush'){await pushEnable();render(true);}
 else if(act==='inInstall'){if(installEvt){try{installEvt.prompt();await installEvt.userChoice;}catch(e){}installEvt=null;}render(true);}
 else if(act==='acOpen'){acct=true;acctErr='';render(false);}
 else if(act==='acClose'){acct=false;acctErr='';render(false);}
 else if(act==='nfTog'){if(!me)return;var nk=b.getAttribute('data-k');if(['train','meal','water'].indexOf(nk)<0)return;var pfn=me.pr.profile=me.pr.profile||{}, nn=pfn.notif=Object.assign({},pfn.notif);if(nn[nk]===false)delete nn[nk];else nn[nk]=false;menuOpen=true;render(true);await saveProgress(me);}
 else if(act==='pcAdd'){var pd=packsRead();if(pd.length>=6){toast(t('pcMax'));return;}pd.push({n:'',price:'',leaves:2});packDraft=pd;render(true);}
 else if(act==='pcDel'){var pe=packsRead();if(pe.length<=1){toast(t('pcMin'));return;}pe.splice(+b.getAttribute('data-i'),1);packDraft=pe;render(true);}
 else if(act==='chPt'){var cc=b.getAttribute('data-c'), ci2=+b.getAttribute('data-i');if(chSel[cc]===ci2)delete chSel[cc];else chSel[cc]=ci2;render(true);}
 else if(act==='chMet'){var cf=b.getAttribute('data-f');if(MF.indexOf(cf)>=0){chMetric=cf;render(true);}}
 else if(act==='bkGet'){await backupDownload();}
 else if(act==='bkSave'){await backupSave();}
 else if(act==='lsTab'){listOff=b.getAttribute('data-v')==='off';render(true);}
 else if(act==='addToggle'){addOpen=!addOpen;addErr='';render(true);}
 else if(act==='mOpen'){var mid=b.getAttribute('data-id');cur=C.members.filter(function(x){return x.m.id===mid;})[0]||null;coachPage=cur?'member':'list';if(cur)lvMarkSeen(cur);confirmDel=false;confirmMonth=0;pkSel=0;render(false);}
 else if(act==='sec'){var sk=b.getAttribute('data-k');secOpen[sk]=!secOpen[sk];render(true);}
 else if(act==='cBack'){cur=null;coachPage=coachHome;render(false);}
 else if(act==='cTab'){var cv=b.getAttribute('data-v');coachHome=cv==='cal'||cv==='more'?cv:'list';coachPage=coachHome;cur=null;addOpen=false;if(coachHome==='cal')calDay=today();render(false);}
 else if(act==='calDay'){calDay=b.getAttribute('data-d');render(true);}
 else if(act==='calToday'){calDay=today();render(true);}
 else if(act==='calPrev'||act==='calNext'){var cd0=keyDate(calDay||today());calDay=ymd(new Date(cd0.getFullYear(),cd0.getMonth(),cd0.getDate()+(act==='calNext'?7:-7)));render(true);}
 else if(act==='calLog'){var lid=b.getAttribute('data-id');cur=C.members.filter(function(x){return x.m.id===lid;})[0]||null;if(!cur)return;loadDraft();coachPage='session';render(false);}
 else if(act==='mBackTo'){coachPage='member';confirmWeek=false;render(false);}
 else if(act==='builder'){coachPage='builder';confirmWeek=false;if(!c.prog.rev){c.prog.rev=Date.now();}render(false);}
 else if(act==='cChat'){chatDraft='';coachPage='chat';render(false);await markRead(c);}
 else if(act==='measure'){msDelKey=null;coachPage='measure';render(false);}
 else if(act==='msDel'){var md=b.getAttribute('data-d');if(msDelKey!==md){msDelKey=md;render(true);return;}msDelKey=null;c.prog.measures=c.prog.measures.filter(function(x){return x.d!==md;});render(true);await saveProg(c);}
 else if(act==='ate'){var ai=+b.getAttribute('data-i'), atd=today(), ad=me.pr.daily[atd]||(me.pr.daily[atd]={}), pl=me.prog.meal.plan;if(!pl[ai])return;
  if(!Array.isArray(ad.eaten))ad.eaten=[];ad.eaten[ai]=!ad.eaten[ai];var all=pl.every(function(_,x){return !!ad.eaten[x];}), bonus=all&&!ad.meal;if(bonus){ad.meal=true;me.pr.points+=10;}
  Object.keys(me.pr.daily).sort().slice(0,-14).forEach(function(x){delete me.pr.daily[x];});render(true);await saveProgress(me);if(bonus)toast(t('mlAllDone'));}
 else if(act==='daily'){var dk=b.getAttribute('data-k')==='meal'?'meal':'water', td=today(), dd=me.pr.daily[td]||(me.pr.daily[td]={});if(dd[dk])return;dd[dk]=true;me.pr.points+=10;
  Object.keys(me.pr.daily).sort().slice(0,-14).forEach(function(x){delete me.pr.daily[x];});render(true);await saveProgress(me);toast(t('dOk'));}
 else if(act==='session'){loadDraft();coachPage='session';render(false);}
 else if(act==='cat'){libCat=b.getAttribute('data-c');editKey=null;render(true);}
 /* coach: member */
 else if(act==='togglePaid'){var ym=+b.getAttribute('data-ym'), mo=c.months.filter(function(x){return x.ym===ym;})[0];if(!mo)return;mo.paid=!mo.paid;render(true);await q(sb.from('member_months').update({paid:mo.paid}).eq('member_id',c.m.id).eq('ym',ym));}
 else if(act==='pkUse'){var uy=+b.getAttribute('data-ym');if(!monthRow(c,uy))return;c.prog.activeYm=uy;confirmMonth=0;render(true);await saveProg(c);toast(t('pkSet'));}
 else if(act==='pkDel'){var dy=+b.getAttribute('data-ym');if(!monthRow(c,dy))return;if(confirmMonth!==dy){confirmMonth=dy;render(true);return;}confirmMonth=0;c.months=c.months.filter(function(x){return x.ym!==dy;});var touched=false;if(c.prog.activeYm===dy){c.prog.activeYm=0;touched=true;}if(c.prog.adjust[dy]){delete c.prog.adjust[dy];touched=true;}render(true);
  await q(sb.from('member_months').delete().eq('member_id',c.m.id).eq('ym',dy));if(touched)await saveProg(c);toast(t('pkDeleted'));}
 else if(act==='mActive'){c.m.active=!c.m.active;render(true);await q(sb.from('members').update({active:c.m.active}).eq('id',c.m.id));}
 else if(act==='mDel'){if(c.m.user_id)return;if(!confirmDel){confirmDel=true;render(true);return;}
  await q(sb.from('members').delete().eq('id',c.m.id));C.members=C.members.filter(function(x){return x!==c;});cur=null;coachPage=coachHome;confirmDel=false;render(false);toast(t('mDeleted'));}
 /* coach: program */
 else if(act==='meal'){coachPage='meal';render(false);}
 else if(act==='mlAdd'){if(c.prog.meal.plan.length>=8)return;c.prog.meal.plan.push({t:'',items:[{n:'',q:'',u:'g',s:''}]});render(true);await saveProg(c);}
 else if(act==='mlDel'){c.prog.meal.plan.splice(+b.getAttribute('data-m'),1);syncMealTimes(c);render(true);await saveProg(c);}
 else if(act==='itAdd'){var pm=c.prog.meal.plan[+b.getAttribute('data-m')];if(!pm||pm.items.length>=12)return;pm.items.push({n:'',q:'',u:'g',s:''});render(true);await saveProg(c);}
 else if(act==='itDel'){var dm=c.prog.meal.plan[+b.getAttribute('data-m')];if(!dm)return;dm.items.splice(+b.getAttribute('data-i'),1);render(true);await saveProg(c);}
 else if(act==='lfReset'){delete c.prog.adjust[adjKey(c)];render(true);await saveProg(c);toast(t('lfResetOk'));}
 else if(act==='plan'){planYm=nowYm();planDay=null;confirmClear=false;coachPage='plan';render(false);}
 else if(act==='pPrev'||act==='pNext'){var nym=planYm+(act==='pNext'?1:-1);if(nym>=nowYm()-2&&nym<=nowYm()+12){planYm=nym;planDay=null;pSel=[];confirmClear=false;}render(false);}
 else if(act==='pDay'){var pdk=b.getAttribute('data-d');confirmClear=false;pKeep();if(pMulti){var pi=pSel.indexOf(pdk);if(pi>=0)pSel.splice(pi,1);else pSel.push(pdk);}else{planDay=pdk;pTime='';}render(true);}
 else if(act==='pMulti'){pMulti=!pMulti;pSel=pMulti&&planDay?[planDay]:[];if(!pMulti&&pAfter&&planDay&&!sessTime(c,keyDate(planDay)))pAfter=false;render(true);}
 else if(act==='muClear'){pSel=[];render(true);}
 else if(act==='pAdd'){var days0=pMulti?pSel.slice().sort():(planDay?[planDay]:[]);if(!days0.length){if(pMulti)toast(t('muNone'));return;}
  pKeep();var kind=pKind, pv0=/^\d\d:\d\d$/.test(pTime)?pTime:(!pMulti&&planDay&&sessTime(c,keyDate(planDay)))||c.prog.schedule.time;
  if(AKINDS.indexOf(kind)>=0){var nct=kind==='cardio'?ctOk(pCt):'', nmin=0;if(kind==='cardio'&&pMin!==''){nmin=Math.round(+pMin);if(!(nmin>=5&&nmin<=180)){toast(t('plMinBad'));return;}}
   var okN=0, why='';days0.forEach(function(dk){var arr=c.prog.schedule.acts[dk]||[], pv=pv0, aft=false;if(arr.length>=4){why=why||'full';return;}
    if(pAfter){var stm=sessTime(c,keyDate(dk));if(!stm){why=why||'nosess';return;}pv=stm;aft=true;}
    if(!arr.some(function(x){return x.k===kind&&x.tm===pv&&!!x.after===aft;})){var ne={k:kind,tm:pv};if(nct)ne.ct=nct;if(kind==='cardio'&&pFast)ne.fast=true;if(aft)ne.after=true;if(nmin)ne.min=nmin;arr.push(ne);}
    arr.sort(function(x,y){return x.tm<y.tm?-1:x.tm>y.tm?1:(x.after?1:0)-(y.after?1:0);});c.prog.schedule.acts[dk]=arr;okN++;});
   if(!okN){toast(pMulti?days0.length+' '+t('muSkip'):t(why==='nosess'?'aftNoSess':'plMaxActs'));return;}
   pruneDates(c);render(true);await saveProg(c);toast(pMulti?okN+' '+t('muDone')+(okN<days0.length?' · '+(days0.length-okN)+' '+t('muSkip'):''):t('plActAdded'));}
  else{ensureManual(c);days0.forEach(function(dk){c.prog.schedule.dates[dk]=pv0;});pruneDates(c);render(true);await saveProg(c);toast(pMulti?days0.length+' '+t('muDone'):t('plCoachSet'));}}
 else if(act==='pKind'){var nk=b.getAttribute('data-k');if(nk!=='coach'&&AKINDS.indexOf(nk)<0)return;pKeep();pKind=nk;render(true);}
 else if(act==='pFast'||act==='pAfter'){pKeep();
  if(act==='pAfter'){if(!pAfter&&!pMulti&&planDay&&!sessTime(c,keyDate(planDay))){toast(t('aftNoSess'));return;}pAfter=!pAfter;if(pAfter&&pKind==='coach')pKind='cardio';}else{pFast=!pFast;pKind='cardio';}render(true);}
 else if(act==='paDel'){if(!planDay)return;var pa=c.prog.schedule.acts[planDay];if(!pa)return;pa.splice(+b.getAttribute('data-i'),1);if(!pa.length)delete c.prog.schedule.acts[planDay];render(true);await saveProg(c);}
 else if(act==='pDel'){var dd=pMulti?pSel.slice():(planDay?[planDay]:[]);if(!dd.length){if(pMulti)toast(t('muNone'));return;}ensureManual(c);dd.forEach(function(dk){delete c.prog.schedule.dates[dk];});render(true);await saveProg(c);}
 else if(act==='pLeave'){if(!planDay)return;var li=c.leaves.indexOf(planDay);
  if(li>=0){await q(sb.from('leaves').delete().eq('member_id',c.m.id).eq('session_day',planDay));c.leaves.splice(li,1);render(true);toast(t('plLvOff'));}
  else{await q(sb.from('leaves').insert({member_id:c.m.id,session_day:planDay}));c.leaves.push(planDay);lvMarkSeen(c);render(true);toast(t('plLvOk'));}}
 else if(act==='pFill'){var fs=c.prog.schedule, fy=Math.floor(planYm/12), fm=planYm%12, fdim=new Date(fy,fm+1,0).getDate(), ftoday=ymd(new Date()), added=0;
  if(!fs.days.length){toast(t('plFillNone'));return;}ensureManual(c);
  for(var fd=1;fd<=fdim;fd++){var fdt=new Date(fy,fm,fd), fk=ymd(fdt);if(fk>=ftoday&&fs.days.indexOf(fdt.getDay())>=0&&!fs.dates[fk]){fs.dates[fk]=fs.time;added++;}}
  pruneDates(c);render(true);await saveProg(c);toast(added?added+' '+t('plFilled'):t('plFillNone'));}
 else if(act==='pClear'){if(!confirmClear){confirmClear=true;render(true);return;}confirmClear=false;ensureManual(c);var cp=ymd(new Date(Math.floor(planYm/12),planYm%12,1)).slice(0,7), ct=ymd(new Date());
  Object.keys(c.prog.schedule.dates).forEach(function(k){if(k.slice(0,7)===cp&&k>=ct)delete c.prog.schedule.dates[k];});Object.keys(c.prog.schedule.acts).forEach(function(k){if(k.slice(0,7)===cp&&k>=ct)delete c.prog.schedule.acts[k];});render(true);await saveProg(c);toast(t('plCleared'));}
 else if(act==='day'){var w=+b.getAttribute('data-w'), ds=c.prog.schedule.days, at=ds.indexOf(w);if(at>=0)ds.splice(at,1);else ds.push(w);render(true);await saveProg(c);}
 else if(act==='tAddW'){k={id:newId('w'),type:'w',focus:'full',hide:false,note:'',ex:[]};c.prog.tasks.push(k);taskId=k.id;coachPage='task';render(false);await saveProg(c);}
 else if(act==='tAddC'){c.prog.tasks.push({id:newId('c'),type:'c',min:30});render(true);await saveProg(c);}
 else if(act==='tEdit'){taskId=b.getAttribute('data-id');coachPage='task';editKey=null;render(false);}
 else if(act==='pkForm'){var fk=b.getAttribute('data-k');pkForm=pkForm===fk?'':fk;render(true);}
 else if(act==='tWhen'){var wid=b.getAttribute('data-id');bWhen[wid]=!bWhen[wid];render(true);}
 else if(act==='tFast'){k=taskById(c,b.getAttribute('data-id'));if(!k||k.type!=='c')return;k.fast=!k.fast;render(true);await saveProg(c);}
 else if(act==='tDel'){var tid=b.getAttribute('data-id');c.prog.tasks=c.prog.tasks.filter(function(x){return x.id!==tid;});render(true);await saveProg(c);}
 else if(act==='tDone'){coachPage='builder';render(false);await saveProg(c);toast(t('bSaved'));}
 else if(act==='week'){if(!confirmWeek){confirmWeek=true;render(true);return;}confirmWeek=false;if(tasks(c).length&&tasks(c).every(function(x){return isDone(c,x);}))c.prog.lastFull=c.prog.rev;c.prog.rev=Date.now();render(true);await saveProg(c);toast(t('bWeekOk'));}
 else if(act==='toggleHide'){k=taskById(c,taskId);k.hide=!k.hide;render(true);await saveProg(c);}
 else if(act==='exAdd'){k=taskById(c,taskId);k.ex.push({k:b.getAttribute('data-k'),sets:3,reps:12,kg:20});render(true);await saveProg(c);}
 else if(act==='exDel'){k=taskById(c,taskId);k.ex.splice(+b.getAttribute('data-i'),1);render(true);await saveProg(c);}
 /* coach: library */
 else if(act==='rEdit'){editKey=b.getAttribute('data-k');render(true);}
 else if(act==='rCancel'){editKey=null;render(true);}
 else if(act==='rReset'){delete LIBX.rename[b.getAttribute('data-k')];editKey=null;render(true);await saveLib();}
 else if(act==='xDel'){var xk=b.getAttribute('data-k');LIBX.custom=LIBX.custom.filter(function(x){return x.k!==xk;});render(true);await saveLib();}
 /* coach: session log */
 else if(act==='dAdd'){draft.push({k:b.getAttribute('data-k'),sets:[{kg:20,reps:10},{kg:20,reps:10},{kg:20,reps:10}]});saveDraft();render(true);}
 else if(act==='sAdd'){var se=draft[+b.getAttribute('data-i')].sets,ls=se[se.length-1];if(se.length<10){se.push({kg:ls.kg,reps:ls.reps});saveDraft();render(true);}}
 else if(act==='sDel'){var sd=draft[+b.getAttribute('data-i')].sets;if(sd.length>1){sd.splice(+b.getAttribute('data-j'),1);saveDraft();render(true);}}
 else if(act==='dDel'){draft.splice(+b.getAttribute('data-i'),1);saveDraft();render(true);}
 else if(act==='dCopy'){tasks(c).forEach(function(tk){if(tk.type==='w')tk.ex.forEach(function(e){if(!draft.some(function(x){return x.k===e.k;})){var a=[];for(var n=0;n<e.sets;n++)a.push({kg:e.kg,reps:e.reps});draft.push({k:e.k,sets:a});}});});saveDraft();render(true);}
 else if(act==='dFinish'){if(!draft.length){toast(t('sEmpty'));return;}
  var srow=await q(sb.from('sessions').insert({member_id:c.m.id,kind:'coach',items:draft,note:draftNote}).select().single());
  c.sessions.unshift(srow);draft=[];draftNote='';try{localStorage.removeItem(draftKey());}catch(e){}coachPage='member';render(false);toast(t('sSaved'));}
}
async function submit(f){
 var id=f.getAttribute('data-form'), c=cur, g=function(x){return document.getElementById(x);};
 if(id==='login'){await doLogin();}
 else if(id==='packs'){var raw=packsRead(), clean=[], seen={};packDraft=raw;
  for(var pi=0;pi<raw.length;pi++){var pn=Number(raw[pi].n), pp=Number(raw[pi].price), pl=Number(raw[pi].leaves);
   if(String(raw[pi].n).trim()===''||!(pn>=1&&pn<=60)||pn!==Math.round(pn)){toast(t('pcBadN'));return;}
   if(String(raw[pi].price).trim()===''||!(pp>=0&&pp<=100000000)){toast(t('pcBadPrice'));return;}
   if(String(raw[pi].leaves).trim()===''||!(pl>=0&&pl<=10)||pl!==Math.round(pl)){toast(t('pcBadLeaves'));return;}
   if(seen[pn]){toast(t('pcDup'));return;}seen[pn]=1;clean.push({n:pn,price:Math.round(pp),leaves:pl});}
  PACKS=normPacks(clean);packDraft=null;render(true);await q(sb.from('coach_library').upsert({coach_id:user.id,custom:LIBX.custom,rename:LIBX.rename,contest:CONTEST,packs:PACKS}));toast(t('pcSaved'));}
 else if(id==='profile'){if(!me)return;var an=g('ac-name').value.trim(), ap=g('ac-phone').value.replace(/\D/g,''), ag=g('ac-goal').value;
  if(!an){toast(t('errName'));return;}if(!/^\d{8}$/.test(ap)){toast(t('errPhone'));return;}
  me.pr.profile=Object.assign({},me.pr.profile,{name:an.slice(0,30),phone:ap,goal:['g1','g2','g3'].indexOf(ag)>=0?ag:'g1'});render(true);await saveProgress(me);toast(t('acSaved'));}
 else if(id==='passwd'){var q1=g('ac-p1').value, q2=g('ac-p2').value;acctErr='';if(q1.length<6)acctErr=t('errPass');else if(q1!==q2)acctErr=t('errPass2');
  if(!acctErr){var pr2=null;try{pr2=await sb.auth.updateUser({password:q1});}catch(e){pr2={error:e};}
   if(pr2&&pr2.error){var pm=String(pr2.error.message||'');acctErr=/fetch|network|Failed/i.test(pm)?t('errNet'):esc(pm.slice(0,120));}}
  render(true);if(!acctErr)toast(t('npOk'));}
 else if(id==='newpass'){var n1=g('np-1').value, n2=g('np-2').value;if(n1.length<6){authErr=t('errPass');render(true);return;}if(n1!==n2){authErr=t('errPass2');render(true);return;}
  var ur=null;try{ur=await sb.auth.updateUser({password:n1});}catch(e){ur={error:e};}
  if(ur&&ur.error){authErr=/fetch|network|Failed/i.test(String(ur.error.message||''))?t('errNet'):/different|same/i.test(String(ur.error.message||''))?t('errPass'):t('npBad');render(true);return;}
  recovering=false;authErr='';await enter(false);toast(t('npOk'));}
 else if(id==='signup'){await signupSubmit();}
 else if(id==='claim'){claimErr='';var mid=null;try{mid=await claim(g('cl-code').value.trim());}catch(e){}if(mid){await enter(false);if(phase==='app')toast(t('welcome'));}else{claimErr=t('claimErr');render(true);}}
 else if(id==='cardio'){var tid=f.getAttribute('data-id'), k=taskById(me,tid), v=Math.round(Number(g('min-'+tid).value));
  if(!k)return;if(!(v>=1&&v<=300)){toast(t('badMin'));return;}
  var s=wstate(me,tid), p=cardioPoints(k.min,v);me.pr.points+=p-(s.pts||0);s.pts=p;s.did=v;s.done=v>=k.min;s.at=today();openCardio=null;render(true);await saveProgress(me);
  toast(s.done?t('cardioDone')+' +'+p+' '+t('pts'):t('cardioPart')+' +'+p);}
 else if(id==='addMember'){var n=g('am-name').value.trim(), e=g('am-email').value.trim().toLowerCase(), pk=+g('am-pack').value;addErr='';
  if(!n)addErr=t('errName');else if(!okEmail(e))addErr=t('errEmail');else if(C.members.some(function(x){return x.m.email.toLowerCase()===e;}))addErr=t('errDup');
  if(addErr){render(true);return;}
  var row;try{row=await q(sb.from('members').insert({coach_id:user.id,name:n,email:e,invite_code:'K'+Math.floor(10000+Math.random()*90000)}).select().single());}
  catch(x){if(x&&x.code==='23505'){addErr=t('errDup');render(true);return;}throw x;}
  var nc=mk(row);nc.prog.rev=Date.now();C.members.push(nc);
  var fm={member_id:row.id,ym:nowYm(),pack:okPack(pk),paid:false};fm.price=packPrice(fm.pack);await q(sb.from('member_months').insert(fm));nc.months.push(fm);
  await saveProg(nc);addOpen=false;cur=nc;coachPage='member';confirmDel=false;render(false);toast(t('cMade'));}
 else if(id==='addMeasure'){var dv=g('ms-d').value, ent={d:dv}, any=false;if(!/^\d{4}-\d\d-\d\d$/.test(dv)||dv>today()){toast(t('msEmpty'));return;}
  MF.forEach(function(f){var raw=g('ms-'+f).value.trim(), n=Number(raw.replace(',','.'));if(raw&&n>0&&n<500){ent[f]=Math.round(n*10)/10;any=true;}});
  if(!any){toast(t('msEmpty'));return;}
  c.prog.measures=c.prog.measures.filter(function(x){return x.d!==dv;});c.prog.measures.push(ent);c.prog.measures.sort(function(x,y){return x.d<y.d?-1:1;});render(true);await saveProg(c);toast(t('msSaved'));}
 else if(id==='chat'){var cc=role==='member'?me:cur, body=g('ch-in').value.trim().slice(0,1000);if(!body||!cc)return;chatDraft='';
  var mrow=await q(sb.from('messages').insert({member_id:cc.m.id,from_coach:role==='coach',body:body}).select().single());cc.msgs.push(mrow);render(true);}
 else if(id==='contest'){var was=CONTEST.on, ti=g('lb-title');CONTEST=was?{on:false,title:''}:{on:true,title:ti?ti.value.trim().slice(0,40):''};board=null;render(true);
  await q(sb.from('coach_library').upsert({coach_id:user.id,custom:LIBX.custom,rename:LIBX.rename,contest:CONTEST}));toast(was?t('lbEnded'):t('lbStarted'));}
 else if(id==='leftFix'){var want=Math.round(Number(g('lf-n').value)), base=leftBase(c);if(base==null)return;if(!(want>=0&&want<=60)||g('lf-n').value.trim()===''){toast(t('lfBad'));return;}
  var delta=want-base;if(delta)c.prog.adjust[adjKey(c)]=delta;else delete c.prog.adjust[adjKey(c)];render(true);await saveProg(c);toast(t('lfSaved'));}
 else if(id==='pkSet'){var sy=Math.round(Number(g('pk-ym').value));if(!(sy>=nowYm()-6&&sy<=nowYm()+1))return;var spk=okPack(g('pk-pack').value), spd=g('pk-paid').checked;
  var oldKey=adjKey(c), hadAdj=!!c.prog.adjust[oldKey], before=leftOf(c), row0=monthRow(c,sy);
  if(!row0&&c.months.length>=12){toast(t('pkFull'));return;}
  var spr=row0&&row0.pack===spk?rowPrice(row0):packPrice(spk); // same package keeps the price it was registered at
  await q(sb.from('member_months').upsert({member_id:c.m.id,ym:sy,pack:spk,paid:spd,price:spr}));
  if(row0){row0.pack=spk;row0.paid=spd;row0.price=spr;}else{c.months.push({member_id:c.m.id,ym:sy,pack:spk,paid:spd,price:spr});sortMonths(c);}
  c.prog.activeYm=sy;pkSel=sy;
  // keep the number of sessions left the coach had corrected by hand
  if(hadAdj&&before!=null){var nb=leftBase(c);if(nb!=null){var dl=before-nb;if(dl&&Math.abs(dl)<=60)c.prog.adjust[sy]=dl;else delete c.prog.adjust[sy];}if(oldKey!==sy)delete c.prog.adjust[oldKey];}
  render(true);await saveProg(c);toast(t('pkSet'));}
 else if(id==='addMonth'){if(c.months.length>=12)return;var wy=Math.round(Number(g('mo-ym').value));if(!(wy>=nowYm()-6&&wy<=nowYm()+11)||monthRow(c,wy))return;var mrow={member_id:c.m.id,ym:wy,pack:okPack(g('mo-pack').value),paid:g('mo-paid').checked};mrow.price=packPrice(mrow.pack);
  await q(sb.from('member_months').insert(mrow));c.months.push(mrow);sortMonths(c);pkForm='';render(true);toast(t('cMonthAdded'));}
 else if(id==='rename'){var rk=f.getAttribute('data-k'), rm=g('r-mn').value.trim(), re=g('r-en').value.trim();
  if(!rm){toast(t('errName'));return;}var cu=custom(rk);if(cu){cu.mn=rm;cu.en=re;}else LIBX.rename[rk]={mn:rm,en:re};editKey=null;render(true);await saveLib();toast(t('rSaved'));}
 else if(id==='addEx'){var xm=g('x-mn').value.trim(), xe=g('x-en').value.trim();
  if(!xm){toast(t('errName'));return;}
  if(libItems(libCat).some(function(x){return curNames(x).mn.toLowerCase()===xm.toLowerCase();})){toast(t('xDup'));return;}
  LIBX.custom.push({k:newId('u'),cat:libCat,mn:xm,en:xe});render(true);await saveLib();toast(t('xAdded'));}
}
async function change(el){
 var f=el.getAttribute('data-f'), d=el.getAttribute('data-d'), c=cur, k, v;
 if(el.id==='ch-ex'){chEx=el.value;render(true);return;}
 if(el.id==='b-focus'){k=taskById(c,taskId);k.focus=FOCUS.indexOf(el.value)>=0?el.value:'full';await saveProg(c);}
 else if(el.id==='b-note'){k=taskById(c,taskId);k.note=el.value.trim();await saveProg(c);}
 else if(el.getAttribute('data-mlt')!=null){var tm2=c.prog.meal.plan[+el.getAttribute('data-mlt')];if(!tm2)return;tm2.t=/^\d\d:\d\d$/.test(el.value)?el.value:'';syncMealTimes(c);await saveProg(c);}
 else if(el.getAttribute('data-ml')!=null){var pm2=c.prog.meal.plan[+el.getAttribute('data-ml')], it2=pm2&&pm2.items[+el.getAttribute('data-it')];if(!it2)return;
  if(f==='n')it2.n=el.value.trim().slice(0,40);else if(f==='q'){var qv=Number(el.value);it2.q=el.value.trim()!==''&&qv>0&&qv<100000?Math.round(qv*10)/10:'';el.value=it2.q;}else if(f==='u')it2.u=UNITS.indexOf(el.value)>=0?el.value:'g';else if(f==='s')it2.s=STATES.indexOf(el.value)>=0?el.value:'';await saveProg(c);}
 else if(el.getAttribute('data-ct')!=null){k=tasks(c)[+el.getAttribute('data-ct')];if(!k)return;k.ct=ctOk(el.value);render(true);await saveProg(c);}
 else if(el.getAttribute('data-td')!=null){k=tasks(c)[+el.getAttribute('data-td')];if(!k)return;k.d=/^\d{4}-\d\d-\d\d$/.test(el.value)?el.value:'';await saveProg(c);}
 else if(el.getAttribute('data-tt')!=null){k=tasks(c)[+el.getAttribute('data-tt')];if(!k)return;k.tm=/^\d\d:\d\d$/.test(el.value)?el.value:'';await saveProg(c);}
 else if(el.id==='pk-ym'){pkSel=Math.round(Number(el.value))||0;render(true);}
 else if(el.id==='b-meal'){c.prog.meal.text=el.value.trim();await saveProg(c);}
 else if(el.id==='b-time'){if(/^\d\d:\d\d$/.test(el.value)){c.prog.schedule.time=el.value;await saveProg(c);}}
 else if(el.id==='p-time'||el.id==='p-kind'){return;}
 else if(el.id==='s-note'){draftNote=el.value.trim();saveDraft();}
 else if(d==='3'){k=taskById(me,taskId);if(!k||isDone(me,k))return;var l=logOf(me,k,true)[k.ex[+el.getAttribute('data-i')].k][+el.getAttribute('data-j')];v=Math.max(0,Number(el.value)||0);if(f==='reps')v=Math.max(1,Math.round(v));l[f]=v;el.value=v;await saveProgress(me);}
 else if(d==='2'){var st=draft[+el.getAttribute('data-i')].sets[+el.getAttribute('data-j')];v=Math.max(0,Number(el.value)||0);if(f==='reps')v=Math.max(1,Math.round(v));st[f]=v;el.value=v;saveDraft();}
 else if(d==='1'){k=taskById(c,taskId);var e=k.ex[+el.getAttribute('data-i')];v=Math.max(0,Number(el.value)||0);if(f==='sets')v=Math.min(10,Math.max(1,Math.round(v)));else if(f==='reps')v=Math.max(1,Math.round(v));e[f]=v;el.value=v;await saveProg(c);}
 else if(f==='min'){k=tasks(c)[+el.getAttribute('data-i')];v=Math.min(300,Math.max(1,Math.round(Number(el.value)||0)));k.min=v;el.value=v;await saveProg(c);}
}
app.addEventListener('click',function(ev){
 var b=ev.target.closest('button');if(!b||b.disabled)return;
 var key=b.getAttribute('data-key');
 if(key){run(function(){return pinKey(key);});return;}
 if(b.getAttribute('data-act'))run(function(){return click(b);});
});
app.addEventListener('submit',function(ev){ev.preventDefault();var f=ev.target;if(f.getAttribute('data-form'))run(function(){return submit(f);});});
app.addEventListener('change',function(ev){var el=ev.target;run(function(){return change(el);});});
app.addEventListener('input',function(ev){if(ev.target.id==='ch-in')chatDraft=ev.target.value;});
setInterval(function(){pollChat().catch(function(){});},15000);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible'&&phase==='app'&&!pending&&(role==='member'||coachPage==='list'||coachPage==='cal'||coachPage==='more')&&!pinStage&&!openCardio&&!chatDraft)run(async function(){await reload();render(true);});});
var lastCheck=0;
function checkVersion(){var now=Date.now();if(now-lastCheck<60000||typeof fetch!=='function')return;lastCheck=now;
 fetch('version.json?t='+now,{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(!j||!(j.v>VERSION))return;var tried=0;try{tried=+sessionStorage.getItem('kunaba-upd')||0;}catch(e){}if(tried>=j.v)return;try{sessionStorage.setItem('kunaba-upd',String(j.v));}catch(e){}if(chatDraft||pending)return;location.replace('/?v='+j.v);}).catch(function(){});}
checkVersion();
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='visible')checkVersion();});
window.__kunaba={ready:boot(),idle:function(){return chain;}};
})();
