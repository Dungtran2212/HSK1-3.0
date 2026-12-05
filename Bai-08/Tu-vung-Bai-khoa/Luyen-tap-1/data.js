// Mỗi hàng: chữ Hán, pinyin, nghĩa, cảnh, câu điền từ, bản dịch, nhiễu, câu ghép, bản dịch, pinyin câu điền.
const V=[
['房间','fángjiān','phòng','room','我|在|房间|里','Tôi ở trong phòng.','学校|书店','这个|房间|很|大','Căn phòng này rất lớn.','Wǒ zài fángjiān lǐ.'],
['外','wài','ngoài, bên ngoài','room','小猫|在|房间|外','Mèo con ở ngoài phòng.','里|前','我|在|学校|外','Tôi ở ngoài trường học.','Xiǎomāo zài fángjiān wài.'],
['只','zhī','lượng từ chỉ con vật','room','我家|有|一|只|猫','Nhà tôi có một con mèo.','个|口','你家|有|几|只|猫','Nhà bạn có mấy con mèo?','Wǒ jiā yǒu yì zhī māo.'],
['小','xiǎo','nhỏ, nhỏ bé','room','这|只|猫|很|小','Con mèo này rất nhỏ.','大|漂亮','我家|有|一|只|小|猫','Nhà tôi có một con mèo nhỏ.','Zhè zhī māo hěn xiǎo.'],
['猫','māo','con mèo','room','我|看见|一|只|猫','Tôi nhìn thấy một con mèo.','狗|病人','那|只|猫|在|哪儿','Con mèo kia ở đâu?','Wǒ kànjiàn yì zhī māo.'],
['没','méi','chưa, không (phủ định)','room','我|没|看见|小猫','Tôi chưa nhìn thấy mèo con.','能|也','我|没|看见|胡医生','Tôi chưa nhìn thấy bác sĩ Hồ.','Wǒ méi kànjiàn xiǎomāo.'],
['看见','kànjiàn','nhìn thấy','room','我|看见|小猫','Tôi nhìn thấy mèo con.','想|是','你|能|看见|小猫|吗','Bạn có thể nhìn thấy mèo con không?','Wǒ kànjiàn xiǎomāo.'],
['桌子','zhuōzi','cái bàn','room','房间|里|有|桌子','Trong phòng có bàn.','猫|书','猫|在|桌子|下','Mèo ở dưới bàn.','Fángjiān lǐ yǒu zhuōzi.'],
['下','xià','ở dưới','room','小猫|在|桌子|下','Mèo con ở dưới bàn.','前|外','桌子|下|有|一|只|猫','Dưới bàn có một con mèo.','Xiǎomāo zài zhuōzi xià.'],
['漂亮','piàoliang','xinh đẹp','room','这|只|猫|很|漂亮','Con mèo này rất đẹp.','小|大','这个|房间|很|漂亮','Căn phòng này rất đẹp.','Zhè zhī māo hěn piàoliang.'],
['在','zài','ở, tại','street','小猫|在|书店|前','Mèo con ở trước tiệm sách.','到|去','我妈妈|在|学校|工作','Mẹ tôi làm việc ở trường học.','Xiǎomāo zài shūdiàn qián.'],
['学校','xuéxiào','trường học','street','我哥哥|在|学校','Anh trai tôi ở trường học.','医院|书店','我|明天|去|学校','Ngày mai tôi đi đến trường.','Wǒ gēge zài xuéxiào.'],
['书店','shūdiàn','tiệm sách','street','我|想|去|书店','Tôi muốn đi tiệm sách.','超市|医院','我|在|书店|买|书','Tôi mua sách ở tiệm sách.','Wǒ xiǎng qù shūdiàn.'],
['前','qián','ở trước','street','我|在|学校|前','Tôi ở trước trường học.','外|里','书店|前|有|一|只|猫','Trước tiệm sách có một con mèo.','Wǒ zài xuéxiào qián.'],
['能','néng','có thể, có khả năng','doctor','你|能|到|医院|吗','Bạn có thể đến bệnh viện không?','想|没','我|能|看见|小猫','Tôi có thể nhìn thấy mèo con.','Nǐ néng dào yīyuàn ma?'],
['到','dào','đến, tới nơi','doctor','胡医生|八点|到|医院','Bác sĩ Hồ đến bệnh viện lúc 8 giờ.','在|看','我|上午九点|到|学校','Tôi đến trường lúc 9 giờ sáng.','Hú yīshēng bā diǎn dào yīyuàn.'],
['午饭','wǔfàn','bữa trưa','lunch','我们|十二点|吃|午饭','Chúng tôi ăn trưa lúc 12 giờ.','晚饭|包子','胡医生|想|吃|午饭','Bác sĩ Hồ muốn ăn trưa.','Wǒmen shí’èr diǎn chī wǔfàn.'],
['饭','fàn','cơm, bữa ăn','lunch','我|想|吃|饭','Tôi muốn ăn cơm.','包子|东西','我们|去|吃|饭|吧','Chúng ta đi ăn cơm nhé.','Wǒ xiǎng chī fàn.'],
['大','dà','to, lớn','doctor','医院|很|大','Bệnh viện rất lớn.','小|漂亮','学校|很|大','Trường học rất lớn.','Yīyuàn hěn dà.'],
['病人','bìngrén','bệnh nhân','doctor','他|是|病人','Anh ấy là bệnh nhân.','医生|老师','医院|里|有|很|多|病人','Trong bệnh viện có rất nhiều bệnh nhân.','Tā shì bìngrén.'],
['多','duō','nhiều','doctor','今天|病人|很|多','Hôm nay bệnh nhân rất đông.','大|小','学校|的|学生|很|多','Học sinh của trường rất đông.','Jīntiān bìngrén hěn duō.'],
['医生','yīshēng','bác sĩ','doctor','我爸爸|是|医生','Bố tôi là bác sĩ.','老师|学生','我妈妈|也|是|医生','Mẹ tôi cũng là bác sĩ.','Wǒ bàba shì yīshēng.'],
['工作','gōngzuò','làm việc, công việc','doctor','我爸爸|在|医院|工作','Bố tôi làm việc ở bệnh viện.','上课|吃饭','胡医生|在|医院|工作','Bác sĩ Hồ làm việc ở bệnh viện.','Wǒ bàba zài yīyuàn gōngzuò.'],
['胡医生','Hú yīshēng','Bác sĩ Hồ','doctor','他|是|胡医生','Anh ấy là bác sĩ Hồ.','医生|病人','胡医生|十二点半|吃|午饭','Bác sĩ Hồ ăn trưa lúc 12 giờ rưỡi.','Tā shì Hú yīshēng.']
].map(([zh,py,vi,scene,fill,fvi,wrong,build,bvi,fpy],id)=>({id,zh,py,vi,scene,fill:fill.split('|'),fvi,wrong:wrong.split('|'),build:build.split('|'),bvi,fpy}));
const SC={room:'Căn phòng',street:'Khu phố',doctor:'Phòng khám',lunch:'Bữa trưa'};
// Điểm chạm theo phần trăm trên ảnh gốc 836 × 470. Các vị trí tách biệt, không chồng nhau.
const SP={room:[['table',53,51,'桌子'],['cat',51,79,'小猫'],['outside',92,48,'房间外'],['chair',24,66,'椅子']],street:[['shop',22,38,'书店'],['school',85,32,'学校'],['cat',19,81,'书店前'],['path',65,77,'']],doctor:[['doctor',35,33,'医生'],['patient',88,48,'病人'],['work',48,78,'工作'],['screen',8,45,'']],lunch:[['doctor',49,28,'胡医生'],['rice',39,80,'饭'],['meal',57,89,'午饭'],['flower',15,71,'']]};
const H=[
{g:0,id:0,scene:'room',text:'房间',vi:'Căn phòng',pick:true,opts:['room','street','doctor']},
{g:0,id:1,scene:'room',text:'房间外',vi:'Bên ngoài phòng',key:'outside'},
{g:0,id:4,scene:'room',text:'一只小猫',vi:'Một con mèo nhỏ',key:'cat'},
{g:0,id:7,scene:'room',text:'桌子',vi:'Cái bàn',key:'table'},
{g:0,id:8,scene:'room',text:'桌子下',vi:'Dưới bàn',key:'cat'},
{g:0,id:11,scene:'street',text:'学校',vi:'Trường học',key:'school'},
{g:0,id:12,scene:'street',text:'书店',vi:'Tiệm sách',key:'shop'},
{g:0,id:13,scene:'street',text:'小猫在书店前。',vi:'Mèo con ở trước tiệm sách.',key:'cat'},
{g:1,id:21,scene:'doctor',text:'医生',vi:'Bác sĩ',key:'doctor'},
{g:1,id:19,scene:'doctor',text:'病人',vi:'Bệnh nhân',key:'patient'},
{g:1,id:22,scene:'doctor',text:'胡医生在医院工作。',vi:'Bác sĩ Hồ làm việc ở bệnh viện.',key:'work'},
{g:1,id:23,scene:'lunch',text:'胡医生',vi:'Bác sĩ Hồ',key:'doctor'},
{g:1,id:16,scene:'lunch',text:'午饭',vi:'Bữa trưa (cả khay đồ ăn)',key:'meal'},
{g:1,id:17,scene:'lunch',text:'饭',vi:'Cơm (bát cơm trắng)',key:'rice'}
];
const STORIES=[{zh:'小猫在哪里？',vi:'Mèo con ở đâu?',scene:'room',scenes:['room','street'],desc:'Theo dấu mèo con, khám phá căn phòng và khu phố.'},{zh:'胡医生的一天',vi:'Một ngày của bác sĩ Hồ',scene:'doctor',scenes:['doctor','lunch'],desc:'Theo chân bác sĩ Hồ từ phòng khám đến bữa trưa.'}];
const MODES=[['learn','01','认识生词','Học từ qua câu','Lật thẻ, nghe từ và câu mẫu'],['hunt','02','找一找','Tìm trong tranh','Chạm đúng vị trí, người hoặc đồ vật'],['match','03','词语配对','Ghép cặp từ','Hai lượt Hán – Việt và Việt – Hán'],['listen','04','听一听','Nghe nhận diện','Nghe từ rồi chọn chữ Hán'],['fill','05','选词填空','Điền từ vào câu','Dùng từ mới trong câu ngắn'],['build','06','连词成句','Ghép câu','Sắp xếp thẻ từ thành câu hoàn chỉnh']];
function punct(t){return (/(?:吗|哪儿)$/.test(t)||t.includes('几只'))?'？':'。'}
function sentence(a){let t=a.join('');return t+punct(t)}
