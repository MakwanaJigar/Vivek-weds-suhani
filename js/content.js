/* All wording of the Kankotri. gu = exactly as printed, en = English translation. */
(function () {
  const names = {
    snehadhin: ['શ્રી પ્રવિણભાઈ દયાળજીભાઈ ગોહેલ','શ્રી પ્રફુલભાઈ દયાળજીભાઈ ગોહેલ','શ્રી નાનજીભાઈ વિઠ્ઠલભાઈ ગોહેલ','શ્રી કાંતિભાઈ નાનજીભાઈ ગોહેલ','શ્રી બાબુભાઈ પોપટભાઈ ગોહેલ','શ્રી શાંતિભાઈ અમૃતભાઈ ગોહેલ','શ્રી પુનમભાઈ અમૃતભાઈ ગોહેલ','શ્રી મુકેશભાઈ અમૃતભાઈ ગોહેલ','શ્રી જીતેન્દ્રભાઈ મગનભાઈ ગોહેલ','શ્રી જયંતીભાઈ હરજીવનભાઈ ગોહેલ','શ્રી બાબુભાઈ હરજીવનભાઈ ગોહેલ','શ્રી પ્રવિણભાઈ હરજીવનભાઈ ગોહેલ','શ્રી રમેશભાઈ હરજીવનભાઈ ગોહેલ','શ્રી મુકેશભાઈ ભીખાભાઈ ગોહેલ','શ્રી મહેશભાઈ ભીખાભાઈ ગોહેલ','શ્રી નિલેષભાઈ પ્રવિણભાઈ ગોહેલ','શ્રી ચેતનભાઈ પ્રવિણભાઈ ગોહેલ','શ્રી મૌલિકભાઈ બિપીનભાઈ ગોહેલ','શ્રી શુભમભાઈ બિપીનભાઈ ગોહેલ','શ્રી તુષારભાઈ પ્રફુલભાઈ ગોહેલ','શ્રી મિતેષભાઈ પ્રફુલભાઈ ગોહેલ'],
    divya: ['સ્વ. રાઘવજીભાઈ ડાહ્યાભાઈ ગોહેલ','સ્વ. દયાળજીભાઈ રાઘવજીભાઈ ગોહેલ','સ્વ. લાલજીભાઈ રાઘવજીભાઈ ગોહેલ','સ્વ. અમૃતભાઈ રાઘવજીભાઈ ગોહેલ','સ્વ. હરજીવનભાઈ ખોડાભાઈ ગોહેલ','સ્વ. ભીખાભાઈ ખોડાભાઈ ગોહેલ','સ્વ. બિપીનભાઈ દયાળજીભાઈ ગોહેલ','સ્વ. શામજીભાઈ અમૃતભાઈ ગોહેલ','સ્વ. અમરશીભાઈ હરજીવનભાઈ ગોહેલ','સ્વ. પોપટભાઈ પ્રાગજીભાઈ ગોહેલ','સ્વ. મગનભાઈ પ્રાગજીભાઈ ગોહેલ'],
    dada: ['સ્વ. દયાળજીભાઈ રાઘવજીભાઈ ગોહેલ','સ્વ. કડવીબેન દયાળજીભાઈ ગોહેલ'],
    ben: ['મધુબેન બાલુભાઈ વાઢેળ','ઈન્દુબેન સંજયકુમાર હિંગુ','મંગળાબેન ધીરજલાલ વાઘેલા','લાભુબેન ભાવેશકુમાર વાઘેલા'],
    dikri: ['મનીષાબેન વિનોદકુમાર વાઘેલા','આરતીબેન વેદાંતકુમાર પંચાલ'],
    bhanej: ['કેવલ વિનોદકુમાર વાઘેલા','સ્મીત વિનોદકુમાર વાઘેલા','ધ્યેય વેદાંતકુમાર પંચાલ'],
    mosal: ['સ્વ. હર્ષદભાઈ બટુકભાઈ ચુડાસમા','શ્રી મનોજભાઈ બટુકભાઈ ચુડાસમા','શ્રી કિશોરભાઈ ઉકાભાઈ ચુડાસમા','શ્રી શૈલેષભાઈ કાન્તીભાઈ ચુડાસમા','શ્રી કમલેશભાઈ રમણિકભાઈ ચુડાસમા','શ્રી જીગ્નેશભાઈ મગનભાઈ ચુડાસમા','શ્રી વૈભવભાઈ પ્રવિણભાઈ ચુડાસમા','શ્રી કેતનભાઈ ભુપતભાઈ ચુડાસમા','શ્રી મહેશભાઈ રણછોડભાઈ ચુડાસમા','શ્રી જીગરભાઈ હર્ષદભાઈ ચુડાસમા','શ્રી કાર્તિકભાઈ હર્ષદભાઈ ચુડાસમા','શ્રી વ્રજ મનોજભાઈ ચુડાસમા','કુ. વંશીકા મનોજભાઈ ચુડાસમા'],
    darshan: ['કુ. વિશ્વા નિલેશભાઈ ગોહેલ','શ્રી દેવ નિલેષભાઈ ગોહેલ','શ્રી હેત ચેતનભાઈ ગોહેલ','શ્રી ધાર્મિક ચેતનભાઈ ગોહેલ','શ્રી નક્ષ મૌલિકભાઈ ગોહેલ','શ્રી કેવીન મૌલિકભાઈ ગોહેલ','શ્રી ધ્રુમિલ તુષારભાઈ ગોહેલ','કુ. મિષ્ટી તુષારભાઈ ગોહેલ'],
    kids: ['વિશ્વા','દેવ','હેત','ધાર્મિક','નક્ષ','કેવીન','કેવલ','ધૃમિલ','સ્મિત','ધ્યેય','મિષ્ટી'],
    nimantrak: ['સ્વ. દયાળજીભાઈ રાઘવજીભાઈ ગોહેલ','શ્રી સુરેશભાઈ દયાળજીભાઈ ગોહેલ','અ.સૌ. ઉષાબેન સુરેશભાઈ ગોહેલ']
  };
  const evPeople = [
    ['લલીતાબેન પ્રવિણભાઈ','ગીતાબેન બિપીનભાઈ','કૈલાશબેન પ્રફુલભાઈ'],
    ['મોનિકાબેન નિલેશભાઈ','જ્યોતિબેન ચેતનભાઈ','વૈશાલીબેન મૌલિકભાઈ'],
    ['સુરેશભાઈ તથા ઉષાબેન'],
    ['મનિષાબેન વિનોદકુમાર','આરતીબેન વેદાંતકુમાર'],
    ['પીન્કીબેન તુષારભાઈ','રીના મિતેષભાઈ'],
    []
  ];

  /* Every word used in the names, in English letters. */
  const roman = {
    'શ્રી':'Shri','સ્વ.':'Late','અ.સૌ.':'Smt.','કુ.':'Kum.','તથા':'&',
    'ગોહેલ':'Gohel','ચુડાસમા':'Chudasama','વાઘેલા':'Vaghela','પંચાલ':'Panchal','વાઢેળ':'Vadhel','હિંગુ':'Hingu',
    'પ્રવિણભાઈ':'Pravinbhai','પ્રફુલભાઈ':'Prafulbhai','દયાળજીભાઈ':'Dayaljibhai','નાનજીભાઈ':'Nanjibhai','વિઠ્ઠલભાઈ':'Viththalbhai','કાંતિભાઈ':'Kantibhai','બાબુભાઈ':'Babubhai','પોપટભાઈ':'Popatbhai','શાંતિભાઈ':'Shantibhai','અમૃતભાઈ':'Amrutbhai','પુનમભાઈ':'Punambhai','મુકેશભાઈ':'Mukeshbhai','જીતેન્દ્રભાઈ':'Jitendrabhai','મગનભાઈ':'Maganbhai','જયંતીભાઈ':'Jayantibhai','હરજીવનભાઈ':'Harjivanbhai','રમેશભાઈ':'Rameshbhai','ભીખાભાઈ':'Bhikhabhai','મહેશભાઈ':'Maheshbhai','નિલેષભાઈ':'Nileshbhai','નિલેશભાઈ':'Nileshbhai','ચેતનભાઈ':'Chetanbhai','મૌલિકભાઈ':'Maulikbhai','બિપીનભાઈ':'Bipinbhai','શુભમભાઈ':'Shubhambhai','તુષારભાઈ':'Tusharbhai','મિતેષભાઈ':'Miteshbhai',
    'રાઘવજીભાઈ':'Raghavjibhai','ડાહ્યાભાઈ':'Dahyabhai','લાલજીભાઈ':'Laljibhai','ખોડાભાઈ':'Khodabhai','શામજીભાઈ':'Shamjibhai','અમરશીભાઈ':'Amarshibhai','પ્રાગજીભાઈ':'Pragjibhai','કડવીબેન':'Kadviben','સુરેશભાઈ':'Sureshbhai','ઉષાબેન':'Ushaben',
    'મધુબેન':'Madhuben','બાલુભાઈ':'Balubhai','ઈન્દુબેન':'Induben','સંજયકુમાર':'Sanjaykumar','મંગળાબેન':'Mangalaben','ધીરજલાલ':'Dhirajlal','લાભુબેન':'Labhuben','ભાવેશકુમાર':'Bhaveshkumar','મનીષાબેન':'Manishaben','મનિષાબેન':'Manishaben','વિનોદકુમાર':'Vinodkumar','આરતીબેન':'Aartiben','વેદાંતકુમાર':'Vedantkumar',
    'હર્ષદભાઈ':'Harshadbhai','બટુકભાઈ':'Batukbhai','મનોજભાઈ':'Manojbhai','કિશોરભાઈ':'Kishorbhai','ઉકાભાઈ':'Ukabhai','શૈલેષભાઈ':'Shaileshbhai','કાન્તીભાઈ':'Kantibhai','કમલેશભાઈ':'Kamleshbhai','રમણિકભાઈ':'Ramnikbhai','જીગ્નેશભાઈ':'Jigneshbhai','વૈભવભાઈ':'Vaibhavbhai','કેતનભાઈ':'Ketanbhai','ભુપતભાઈ':'Bhupatbhai','રણછોડભાઈ':'Ranchhodbhai','જીગરભાઈ':'Jigarbhai','કાર્તિકભાઈ':'Kartikbhai','વ્રજ':'Vraj','વંશીકા':'Vanshika',
    'વિશ્વા':'Vishwa','દેવ':'Dev','હેત':'Het','ધાર્મિક':'Dharmik','નક્ષ':'Naksh','કેવીન':'Kevin','કેવલ':'Keval','ધ્રુમિલ':'Dhrumil','ધૃમિલ':'Dhrumil','સ્મીત':'Smit','સ્મિત':'Smit','ધ્યેય':'Dhyey','મિષ્ટી':'Mishti',
    'લલીતાબેન':'Lalitaben','ગીતાબેન':'Gitaben','કૈલાશબેન':'Kailashben','મોનિકાબેન':'Monikaben','જ્યોતિબેન':'Jyotiben','વૈશાલીબેન':'Vaishaliben','પીન્કીબેન':'Pinkiben','રીના':'Rina'
  };
  const toEn = s => s.split(' ').map(w => roman[w] || w).join(' ');
  const mapAll = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.map(toEn)]));

  window.KANKOTRI = {
    gu: {
      title: 'શુભવિવાહ : ચિ. વિવેક – ચિ. સુહાની',
      flap: 'ગોહેલ પરિવાર<br>ના હરખના તેડા', snehi: 'સ્નેહી', langLabel: 'ભાષા',
      ini: 'વિ & સુ', tap: 'ખોલવા માટે સ્પર્શ કરો', skip: 'આગળ વધો', auto: 'ઓટો-સ્ક્રોલ', pause: 'ઓટો-સ્ક્રોલ રોકો', music: 'સંગીત વગાડો', musicOff: 'સંગીત બંધ કરો',
      ganeshay: '॥ શ્રી ગણેશાય નમઃ ॥', shubh: 'શુભવિવાહ', dateMain: 'તા.&nbsp;૨-૩-૨૦૨૭, મંગળવાર',
      dateBig: 'તા.&nbsp;૨-૩-૨૦૨૭', groomS: 'વિવેક', brideS: 'સુહાની', and: '&',
      groom: 'ચિ. વિવેક', bride: 'ચિ. સુહાની',
      khodiyar: '॥ શ્રી ખોડીયાર માતાય નમઃ ॥', bapa: '॥ શ્રી બાપા સીતારામ ॥', chamunda: '॥ શ્રી ચામુંડાય માતાય નમઃ ॥',
      sujna: 'સુજ્ઞ મહાશય',
      p1: 'સહર્ષ ખુશાલી સાથે જણાવવાનું કે આઈશ્રી ખોડિયાર માતાજી તથા ચામુંડા માતાજીની અસીમ કૃપાથી<br>ગામ કાત્રોડી (હાલ અમદાવાદ) નિવાસી',
      p2: '<b>અ.સૌ. ઉષાબેન તથા શ્રી સુરેશભાઈ દયાળજીભાઈ ગોહેલ</b>ના સુપુત્ર',
      na: 'ના શુભલગ્ન',
      p3: 'ગામ ઉંઝા (હાલ અમદાવાદ) નિવાસી <b>અ.સૌ. જાગૃતિબેન તથા શ્રી વિજયભાઈ ત્રિભોવનભાઈ બારોટ</b>ની સુપુત્રી સાથે સંવત ૨૦૮૩ મહા વદ-૧૦ને મંગળવાર તા.&nbsp;૨-૩-૨૦૨૭ના રોજ શુભલગ્ન નિરધાર્યા છે.',
      p4: 'તો આ શુભપ્રસંગે આપ સર્વે વહેલાસર પધારીને શોભામાં અભિવૃધ્ધિ કરશોજી.',
      hDada: 'દાદા-દાદીના આશીર્વાદ', hEvents: 'માંગલિક પ્રસંગો',
      eSave: 'શુભલગ્ન', hSave: 'સ્ક્રેચ કરીને જુઓ', sWeek: 'મંગળવાર', sDay: '૨', sMonth: 'માર્ચ', sYear: '૨૦૨૭', sNote: 'સંવત ૨૦૮૩, મહા વદ-૧૦', cal: 'કેલેન્ડરમાં ઉમેરો', scratch: 'તારીખ જોવા માટે હૃદયને સ્ક્રેચ કરો',
      events: [
        ['મંગલ ગીતો-ગીત ગુંજન','રવિવાર','તા.&nbsp;૨૮-૨-૨૦૨૭','બપોરે ૩:૦૦ કલાકે'],
        ['ગણેશ સ્થાપના/મંડપમુહૂર્ત','સોમવાર','તા.&nbsp;૧-૩-૨૦૨૭','સવારે ૭:૧૫ કલાકે'],
        ['સ્વરૂચિભોજન','સોમવાર','તા.&nbsp;૧-૩-૨૦૨૭','બપોરે ૧૨:૧૫ કલાકે'],
        ['રાસ ગરબા','સોમવાર','તા.&nbsp;૧-૩-૨૦૨૭','સાંજે ૮:૩૦ કલાકે'],
        ['જાન પ્રસ્થાન','મંગળવાર','તા.&nbsp;૨-૩-૨૦૨૭','સવારે ૯:૩૦ કલાકે','અમારા શુભ સ્થળથી લગ્ન સ્થળ મુકામે જશે.'],
        ['હસ્ત મેળાપ','મંગળવાર','તા.&nbsp;૨-૩-૨૦૨૭','સવારે ૧૧ કલાકે','(લગ્ન સ્થળે)']
      ],
      persons: 'વ્યક્તિ/સહકુટુંબ',
      hPlace: 'શુભ સ્થળ', place: 'ગેટ નં. ૬, એ-૧૪૪, જીવન જ્યોત સોસાયટી,<br>મનમોહન પાર્કની આગળ,<br>શ્યામવેદ રેસીડેન્સીની સામે, ઓઢવ, અમદાવાદ.',
      hVenue: 'શુભ લગ્ન સ્થળ', venue: '<b>શ્રમિક પાર્ટી પ્લોટ</b><br>ચકુડીયા મહાદેવ રોડ, ઈન્ડસ્ટ્રીયલ એરિયા,<br>રખિયાલ, અમદાવાદ-૩૮૦૦૨૧.',
      map: 'નકશામાં જુઓ', eCount: 'હસ્ત મેળાપ સુધી', units: ['દિવસ','કલાક','મિનિટ','સેકન્ડ'], countLine: 'તા.&nbsp;૨-૩-૨૦૨૭, સવારે ૧૧ કલાકે', begun: 'શુભ ઘડી આવી ગઈ',
      hFam: 'સ્નેહીજનો', hPhotos: 'યાદગાર પળો', prev: 'પાછલો ફોટો', next: 'આગલો ફોટો', hHome: 'શુભ સ્થળ', bless: 'આશીર્વાદ મોકલો', blessed: 'આપના આશીર્વાદ પહોંચી રહ્યા છે',
      note: '<b>નોંધ :</b> શ્રી વાસ્તુ પૂજન તા.&nbsp;૧-૩-૨૦૨૭, સોમવાર સવારે ૧૦-૦૦ થી ૧-૦૦ કલાકે',
      hSneh: 'સ્નેહાધીન', hDivya: 'દિવ્ય આશિષ', hBen: 'બેન-બનેવી પક્ષ', hDikri: 'દિકરી-જમાઈ', hBhanej: 'ભાણેજ પક્ષ', hMosal: 'મોસાળ પક્ષ', hDarshan: 'દર્શનાભિલાષી',
      hFirm: 'ફર્મ', mo: 'મો.',
      firms: [['ફીટવેલ ફેશન એન્ડ ક્લોથ','સી.ટી.એમ.'],['ફેનીક્ષ','સોનીની ચાલી'],['ફીટવેલ ફેશન હબ','સોનીનીચાલ'],['ગોહેલ ધ ટેલર હબ','ઓઢવ'],['બાપાસીતારામ સાડી સેન્ટર','ઓઢવ ગામ']],
      hTahuko: 'ટહુકો', tahuko: 'અમે તો તૈયાર છીએ, તમે પણ થઈ જજો તૈયાર, મામા-કાકાના લગ્નમાં થશે ખુશીઓની બહાર, નાચવા, ગાવા ને મોજ કરવા આવજો ઝટપટ, તમારી રાહ જોશુ અમે સૌ નાનકડાં નટખટ...',
      hNim: 'નિમંત્રક', addr: 'ગેટ નં. ૬, એ-૧૪૪, જીવન જ્યોત સોસાયટી, મનમોહન પાર્કની આગળ,<br>શ્યામવેદ રેસીડેન્સીની સામે, ઓઢવ, અમદાવાદ.',
      names, evPeople
    },
    en: {
      title: 'Wedding Invitation : Chi. Vivek – Chi. Suhani', langLabel: 'Language',
      ini: 'V & S', tap: 'Tap to Open', skip: 'Skip', auto: 'Auto-scroll', pause: 'Pause auto-scroll', music: 'Play music', musicOff: 'Stop music',
      flap: 'A joyous invitation from<br>the Gohel family', snehi: 'Dear',
      ganeshay: '॥ Shri Ganeshay Namah ॥', shubh: 'Wedding Invitation', dateMain: 'Tuesday, 2 March 2027', dateBig: '2-3-2027',
      groom: 'Chi. Vivek', bride: 'Chi. Suhani', groomS: 'Vivek', brideS: 'Suhani', and: '&',
      khodiyar: '॥ Shri Khodiyar Matay Namah ॥', bapa: '॥ Shri Bapa Sitaram ॥', chamunda: '॥ Shri Chamunday Matay Namah ॥',
      sujna: 'Dear Guest',
      p1: 'With immense joy, and by the boundless grace of<br>Aaishri Khodiyar Mataji and Chamunda Mataji,<br>residents of village Katrodi (now Ahmedabad)',
      p2: '<b>Smt. Ushaben & Shri Sureshbhai Dayaljibhai Gohel</b><br>announce the wedding of their son',
      na: 'with',
      p3: 'daughter of<br><b>Smt. Jagrutiben & Shri Vijaybhai Tribhovanbhai Barot</b><br>residents of village Unjha (now Ahmedabad),<br>fixed for the auspicious day of Tuesday, 2-3-2027,<br>Maha Vad 10, Samvat 2083.',
      p4: 'We request you all to come early<br>and add to the grace of this happy occasion.',
      hDada: 'Blessings of Our Grandparents', hEvents: 'Auspicious Occasions',
      eSave: 'Wedding day', hSave: 'Scratch to Reveal', sWeek: 'Tuesday', sDay: '2', sMonth: 'March', sYear: '2027', sNote: 'Samvat 2083, Maha Vad 10', cal: 'Add to Calendar', scratch: 'Scratch the heart to reveal the date',
      events: [
        ['Mangal Geet & Geet Gunjan','Sunday','28-2-2027','3:00 PM'],
        ['Ganesh Sthapana / Mandap Muhurat','Monday','1-3-2027','7:15 AM'],
        ['Swaruchi Bhojan (Feast)','Monday','1-3-2027','12:15 PM'],
        ['Raas Garba','Monday','1-3-2027','8:30 PM'],
        ['Jaan Prasthan (Baraat Departure)','Tuesday','2-3-2027','9:30 AM','The baraat leaves our home venue for the wedding venue.'],
        ['Hast Melap','Tuesday','2-3-2027','11:00 AM','(At the wedding venue)']
      ],
      persons: 'guests / with family',
      hPlace: 'Home Venue', place: 'Gate No. 6, A-144, Jivan Jyot Society,<br>in front of Manmohan Park,<br>opp. Shyamved Residency, Odhav, Ahmedabad.',
      hVenue: 'Wedding Venue', venue: '<b>Shramik Party Plot</b><br>Chakudiya Mahadev Road, Industrial Area,<br>Rakhial, Ahmedabad-380021.', map: 'View on Map',
      note: '<b>Note :</b> Shri Vastu Pujan on Monday, 1-3-2027, from 10:00 AM to 1:00 PM',
      eCount: 'Until the Hast Melap', units: ['Days','Hours','Minutes','Seconds'], countLine: '2 March 2027, 11:00 AM', begun: 'The auspicious moment is here',
      hFam: 'With Love', hSneh: 'With Love & Affection', hDivya: 'Divine Blessings', hBen: 'Sisters & Brothers-in-law', hDikri: 'Daughters & Sons-in-law', hBhanej: 'Nephews', hMosal: 'Maternal Family', hDarshan: 'Eagerly Awaiting Your Presence',
      hPhotos: 'Our Moments', prev: 'Previous photo', next: 'Next photo',
      hFirm: 'Firms', mo: 'Mob.',
      firms: [['Fitwell Fashion & Cloth','C.T.M.'],['Phoenix','Soni ni Chali'],['Fitwell Fashion Hub','Soni ni Chal'],['Gohel The Tailor Hub','Odhav'],['Bapasitaram Saree Center','Odhav Gam']],
      hTahuko: 'A Little Call', tahuko: 'We are all ready, so you get ready too!<br>At our uncle’s wedding, joy will be in full bloom.<br>Come quickly to dance, to sing and to have fun,<br>all of us little rascals will be waiting for you...',
      hNim: 'Invited By', hHome: 'Our Home', addr: 'Gate No. 6, A-144, Jivan Jyot Society, in front of Manmohan Park,<br>opp. Shyamved Residency, Odhav, Ahmedabad.',
      bless: 'Send a Blessing', blessed: 'Your blessing is on its way',
      names: mapAll(names), evPeople: evPeople.map(a => a.map(toEn))
    },
    /* Add the couple's photos here, e.g. ['photos/1.jpg', 'photos/2.jpg']; the gallery appears once there is at least one. */
    photos: [],
    weddingISO: '2027-03-02T11:00:00+05:30',
    phones: [['9974047905'],['9428899458'],['98256 29506'],['7878441744','9879971509'],['9978129618']],
    hostPhone: '9974047905',
    maps: {
      place: 'Jivan Jyot Society, Manmohan Park, Odhav, Ahmedabad',
      venue: 'Shramik Party Plot, Chakudiya Mahadev Road, Rakhial, Ahmedabad 380021'
    }
  };
})();
