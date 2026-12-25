// UniLayer survey. Open script.google.com, paste this file, press Run.
function createSurvey() {
  var form = FormApp.create('UniLayer: student survey / студенттерге сауалнама');
  form.setDescription(
    'We are designing an app for IITU students. 10 questions, about 3 minutes. The survey is anonymous: please do not write names. The answers are used only in a course project.\n\n' +
    'IITU студенттеріне арналған қосымша жасап жатырмыз. 10 сұрақ, шамамен 3 минут. Сауалнама анонимді: есімдерді жазбаңыз. Жауаптар тек курстық жобада қолданылады.');
  form.setCollectEmail(false);
  form.setProgressBar(true);

  function one(title, options, other) {
    var q = form.addMultipleChoiceItem().setTitle(title).setChoiceValues(options).setRequired(true);
    if (other) q.showOtherOption(true);
  }

  one('1. What year are you in? / Нешінші курста оқисыз?',
    ['Year 1 / 1-курс', 'Year 2 / 2-курс', 'Year 3 / 3-курс', 'Year 4 / 4-курс', 'Master’s / Магистратура', 'I do not study at IITU / IITU-де оқымаймын']);

  form.addCheckboxItem()
    .setTitle('2. Which apps did you open for your studies on your last study day? / Соңғы оқу күні оқу үшін қандай қосымшаларды аштыңыз?')
    .setHelpText('Choose all that apply / Барлығын белгілеңіз')
    .setChoiceValues(['Platonus', 'Microsoft Teams', 'Telegram', 'WhatsApp', 'Google Drive / OneDrive', 'None / Ешқайсысын'])
    .showOtherOption(true).setRequired(true);

  one('3. Where did you find the link to your last online class? / Соңғы онлайн сабақтың сілтемесін қайдан таптыңыз?',
    ['Teams calendar or channel / Teams күнтізбесі немесе арнасы', 'Group chat / Топ чаты', 'I asked a classmate / Курстасымнан сұрадым', 'I did not find it in time / Уақытында таппадым', 'I had no online classes / Онлайн сабақ болған жоқ'], true);

  one('4. After RK1 and RK2, do you know what exam score you need for the final grade you want? / РК1 мен РК2-ден кейін қалаған қорытынды баға үшін емтиханнан қанша балл керегін білесіз бе?',
    ['Yes, I know it / Иә, білемін', 'I calculate it myself / Өзім есептеймін', 'I know it roughly / Шамамен білемін', 'No / Жоқ']);

  one('5. What happened the last time you needed a recording of a class? / Соңғы рет сабақтың жазбасы керек болғанда не болды?',
    ['I found it quickly / Тез таптым', 'I found it after a long search / Ұзақ іздеп таптым', 'I did not find it / Таппадым', 'There was no recording / Жазба болмаған', 'I have never needed one / Керек болған емес']);

  one('6. What do you usually do when you need a room to study between classes? / Сабақ арасында оқуға аудитория керек болса, әдетте не істейсіз?',
    ['I walk and check the rooms / Аудиторияларды аралап қараймын', 'I go to coworking or the library / Коворкингке немесе кітапханаға барамын', 'I stay in the corridor or a cafe / Дәлізде немесе кафеде отырамын', 'I go home / Үйге қайтамын', 'I do not need a room / Аудитория керек емес'], true);

  one('7. What did you do the last time you had a question for a teacher in the evening? / Соңғы рет кешке мұғалімге сұрағыңыз болғанда не істедіңіз?',
    ['I wrote at once / Бірден жаздым', 'I waited until the next day / Келесі күнді күттім', 'I asked a classmate / Курстасымнан сұрадым', 'I did not ask anyone / Ешкімнен сұрамадым', 'It has never happened / Ондай болған емес']);

  one('8. If you were treated unfairly at the university, would you report it? / Университетте сізге әділетсіздік жасалса, шағым берер ме едіңіз?',
    ['Yes, with my name / Иә, атымды жазып', 'Yes, but only anonymously / Иә, бірақ тек анонимді', 'No / Жоқ', 'I am not sure / Білмеймін']);

  form.addCheckboxItem()
    .setTitle('9. Which functions would you use most often? / Қай функцияларды ең жиі қолданар едіңіз?')
    .setHelpText('Choose up to 3 / 3-ке дейін таңдаңыз')
    .setChoiceValues([
      'Short video lessons by year and subject / Курс пен пән бойынша қысқа видеосабақтар',
      'Online class with automatic attendance / Қатысу автоматты белгіленетін онлайн сабақ',
      'Exam score I need for my goal / Мақсатыма керек емтихан балы',
      'Free rooms now / Қазір бос аудиториялар',
      'Chat with teachers and their working hours / Мұғаліммен чат және оның жұмыс уақыты',
      'Anonymous report / Анонимді шағым',
      'Student ranking / Студенттер рейтингі',
      'Live captions in online classes / Онлайн сабақтағы субтитр',
      'None of these / Ешқайсысын'])
    .setValidation(FormApp.createCheckboxValidation()
      .setHelpText('Choose up to 3 / 3-ке дейін таңдаңыз').requireSelectAtMost(3).build())
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('10. What was the most difficult thing about your studies last week? / Өткен аптада оқуда ең қиын болған нәрсе қандай?')
    .setHelpText('One or two sentences, without names / Бір-екі сөйлем, есімсіз')
    .setRequired(false);

  if (typeof form.setPublished === 'function') form.setPublished(true);
  Logger.log('Send this link to students: ' + form.getPublishedUrl());
  Logger.log('Edit the form here: ' + form.getEditUrl());
}
