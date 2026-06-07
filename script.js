const moodBtns = document.querySelectorAll('.mood-btn');
const foodDisplay = document.getElementById('foodDisplay');
const randomBtn = document.getElementById('randomBtn');
const factBox = document.getElementById('factBox');

let currentMood = '';
let lastIndex = -1;

const facts = [
    'ایرانی‌ها سالانه بیش از ۲ میلیون تن برنج مصرف می‌کنن! 🍚',
    'زعفران ایران بهترین زعفران دنیاست و به "طلای سرخ" معروفه! 🌺',
    'نان سنگک اولین بار توسط سربازان نادرشاه اختراع شد! 🍞',
    'ایران بزرگترین تولیدکننده زرشک دنیاست! 🍇',
    'دسر "شله‌زرد" بیش از ۱۰۰۰ سال قدمت داره! 🍮',
    'آش رشته معمولاً برای نذری در ماه محرم پخته می‌شه! 🍜',
    'کباب کوبیده ایرانی در لیست ۵۰ غذای برتر دنیا قرار داره! 🍖',
    'سالاد شیرازی از سال ۱۳۰۰ به این شکل معروف شده! 🥗',
    'قورمه‌سبزی غذای ملی ایرانی‌هاست و بیشتر از ۲۰۰۰ سال قدمت داره! 🌿',
    'ایرانی‌ها سالانه ۴۰ کیلوگرم نان به ازای هر نفر مصرف می‌کنن! 🍞'
];

const foodsData = [
  {name:'چلو کباب',emoji:'🍖',description:'کباب داغ روی برنج زعفرانی!',mood:['hungry','party'],reason:'وقتی خیلی گرسنه‌ای، فقط کباب می‌تونه آرومت کنه. برنج زعفرانی‌ش هم که دیگه حرف نداره!',ingredients:'گوشت چرخ‌کرده، پیاز، زعفران، برنج'},
  {name:'زرشک‌پلو با مرغ',emoji:'🍗',description:'برنج با زرشک و خلال پسته و مرغ طلایی!',mood:['hungry','party'],reason:'زرشک‌پلو مثل یه تابلو زیباست و وقتی بخوریش انگار تو بهشتی!',ingredients:'برنج، زرشک، مرغ، خلال پسته و بادام'},
  {name:'قرمه‌سبزی',emoji:'🍲',description:'سبزی، گوشت، لوبیا و لیمو عمانی!',mood:['hungry','winter'],reason:'قرمه‌سبزی غذای ملی ماست! وقتی گرسنه‌ای، بشقابی از این بخوری انگار داری نفس می‌کشی!',ingredients:'سبزی قرمه، گوشت، لوبیا قرمز، لیمو عمانی'},
  {name:'آش رشته',emoji:'🍜',description:'آشِ پر از رشته، کشک و پیاز داغ!',mood:['sad','winter'],reason:'وقتی غمگینی، آش رشته مثل یه آغوش گرمه. کشک و پیاز داغش هم حال رو جا میاره!',ingredients:'رشته آش، عدس، لوبیا، کشک، پیاز داغ'},
  {name:'تخم‌مرغ آب‌پز',emoji:'🥚',description:'فقط یه تخم‌مرغ ساده!',mood:['lazy'],reason:'تنبل‌تر از این نمی‌شه! بذار تو آب بجوشه، بردار و بخور. تموم!',ingredients:'تخم‌مرغ (فقط همین!)'},
  {name:'سالاد شیرازی',emoji:'🥗',description:'خیار، گوجه و پیاز با آبلیمو!',mood:['healthy'],reason:'رژیم داری؟ سالاد شیرازی بخور که هم لاغر می‌شی هم حالت خوب می‌شه!',ingredients:'خیار، گوجه‌فرنگی، پیاز، آبلیمو'},
  {name:'آبگوشت',emoji:'🍲',description:'گوشت، لوبیا، سیب‌زمینی و نون تازه!',mood:['winter','hungry'],reason:'سرما خوردی؟ آبگوشت بخور که گرمت کنه! نون رو هم توش بکن که دیگه حرف نداره!',ingredients:'گوشت، لوبیا، سیب‌زمینی، پیاز'},
  {name:'خورشت قورمه‌سبزی تند',emoji:'🌶️',description:'قورمه‌سبزی با فلفل تند!',mood:['spicy','winter'],reason:'دلت تند می‌خواد؟ قورمه‌سبزی رو با فلفل تند بخور که آتیش بگیری!',ingredients:'سبزی قرمه، گوشت، فلفل تند، لیمو عمانی'},
  {name:'کله‌پاچه',emoji:'🐑',description:'کله و پاچه گوسفند با نون!',mood:['random','winter'],reason:'خوردن کله‌پاچه یعنی شجاعت! صبح زود بخوری تا شب سرحالی!',ingredients:'کله گوسفند، پاچه، نخود'},
  {name:'جوجه کباب',emoji:'🍗',description:'جوجه‌های کبابی با زعفران و لیمو!',mood:['party','hungry'],reason:'مهمونی داری؟ جوجه کباب بزن که همه تعریف کنن! عطر زعفرانش کل محله رو می‌کشه!',ingredients:'جوجه، زعفران، لیموترش، پیاز'},
  {name:'ته‌چین',emoji:'🍚',description:'برنج زعفرانی با مرغ و ماست!',mood:['sad','party'],reason:'ته‌چین غذای پولدارهاست! وقتی غمگینی، یه تیکه از این بخوری حالت خوب می‌شه!',ingredients:'برنج، ماست، زعفران، مرغ، تخم‌مرغ'},
  {name:'ساندویچ ژامبون و پنیر',emoji:'🥪',description:'نون، ژامبون، پنیر و یه ذره سس!',mood:['lazy'],reason:'تنبل‌ترین غذا! فقط بازش کن و بخور. حتی ظرف هم نمی‌خواد بشوری!',ingredients:'نون، ژامبون، پنیر، کاهو'},
  {name:'نون و پنیر و سبزی',emoji:'🧀',description:'نون تازه، پنیر و سبزی خوشمزه!',mood:['lazy','healthy'],reason:'کلاسیک‌ترین غذای تنبل‌ها! هیچ آشپزی‌ای نمی‌خواد، فقط بخور!',ingredients:'نون، پنیر، سبزی، گردو'},
  {name:'باقالی‌پلو با گوشت',emoji:'🥘',description:'برنج با باقالی، شوید و گوشت!',mood:['party','hungry'],reason:'باقالی‌پلو غذای مجلسیه! مهمون میاد، باقالی‌پلو درست کن تا بگن آفرین عالی شد!',ingredients:'برنج، باقالی، شوید، گوشت'},
  {name:'کوکو سبزی',emoji:'🥗',description:'کوکو پر از سبزی و گردو!',mood:['party','healthy'],reason:'مهمون گیاه‌خوار داری؟ کوکو سبزی بزن که همه عاشقش بشن!',ingredients:'سبزی کوکو، تخم‌مرغ، گردو، زرشک'},
  {name:'سوپ جو',emoji:'🥣',description:'سوپِ جو با هویج و جعفری!',mood:['winter','sad'],reason:'سوپ جو مثل یه پتوی گرمه! با یه تیکه نون تازه... اوه عجب حالی!',ingredients:'جو، هویج، سیب‌زمینی، جعفری'},
  {name:'دلمه برگ مو',emoji:'🍇',description:'برگ مو پر از برنج و گوشت!',mood:['winter','party'],reason:'دلمه غذای سنگینه که تو زمستون آدم رو گرم می‌کنه!',ingredients:'برگ مو، برنج، گوشت، سبزی'},
  {name:'خورشت قیمه',emoji:'🍲',description:'گوشت چرخ‌کرده، لپه و سیب‌زمینی!',mood:['winter','hungry'],reason:'قیمه غذای زمستونه! با برنج زعفرانی بخوری انگار تو بهشتی!',ingredients:'گوشت چرخ‌کرده، لپه، سیب‌زمینی، زعفران'},
  {name:'کباب سبزیجات',emoji:'🍢',description:'فلفل دلمه‌ای، بادمجان و پیاز کبابی!',mood:['healthy','spicy'],reason:'رژیم داری ولی دلت کباب می‌خواد؟ سبزیجات رو بکب که هم سیر شی هم لاغر!',ingredients:'فلفل دلمه‌ای، بادمجان، پیاز، کدو'},
  {name:'آش جو',emoji:'🍜',description:'آشِ جو با کشک و پیاز داغ!',mood:['healthy','winter'],reason:'آش جو سبکه و برای رژیم عالیه! کشکش هم کلسیم داره!',ingredients:'جو، سبزی، کشک، پیاز داغ'},
  {name:'مرغ و سالاد',emoji:'🥗',description:'سینه مرغ با سالاد رنگارنگ!',mood:['healthy'],reason:'پروتئین و ویتامین با هم! رژیم داری؟ این بهترینه!',ingredients:'سینه مرغ، کاهو، خیار، گوجه'},
  {name:'دیزی سنگی',emoji:'🍲',description:'گوشت و لوبیا تو ظرف سنگی!',mood:['random','hungry'],reason:'دیزی سنگی غذای پادشاهیه! با نون تازه و پیاز... اوه عجب حالی!',ingredients:'گوشت، لوبیا، سیب‌زمینی، نمک'},
  {name:'خورشت فسنجان',emoji:'🍗',description:'مرغ با گردو و انار!',mood:['random','party'],reason:'فسنجان غذای عروسی‌هاست! شیرین و ترش و خوشمزه!',ingredients:'مرغ، گردو، رب انار، پیاز'},
  {name:'پلو ماش و اسفناج',emoji:'🥬',description:'برنج با ماش و اسفناج!',mood:['random','healthy'],reason:'ماش و اسفناج غذای سنتیه! خوردنش یعنی سلامتی!',ingredients:'برنج، ماش، اسفناج، پیاز'},
  {name:'عدس‌پلو',emoji:'🍚',description:'برنج با عدس و کشمش!',mood:['hungry','random'],reason:'عدس‌پلو غذای مقوی و ارزونه! با کشمش و خلال پسته عالی می‌شه!',ingredients:'برنج، عدس، کشمش، پیاز داغ'},
  {name:'لوبیا‌پلو',emoji:'🍚',description:'برنج با لوبیا سبز و گوشت چرخ‌کرده!',mood:['hungry','winter'],reason:'لوبیا‌پلو با کشک غذای کاملیه!',ingredients:'برنج، لوبیا سبز، گوشت چرخ‌کرده، پیاز'},
  {name:'خورشت بامیه',emoji:'🍲',description:'بامیه با گوشت و آبلیمو!',mood:['random','winter'],reason:'بامیه خورشتِ لعنتیه که عاشقشی!',ingredients:'بامیه، گوشت، آبلیمو، پیاز'},
  {name:'خورشت کرفس',emoji:'🍲',description:'کرفس با گوشت و لیمو عمانی!',mood:['healthy','random'],reason:'کرفس برای فشار خونت خوبه!',ingredients:'کرفس، گوشت، لیمو عمانی، پیاز'},
  {name:'بادمجان‌پلو',emoji:'🍚',description:'برنج با بادمجان سرخ‌شده و زرشک!',mood:['hungry','lazy'],reason:'بادمجان‌پلو برای گیاه‌خوارا عالیه!',ingredients:'برنج، بادمجان، زرشک، پیاز'},
  {name:'آش انار',emoji:'🍜',description:'آشِ انار با گوشت و سبزی!',mood:['winter','party'],reason:'آش انار مخصوص شب یلداست!',ingredients:'انار، گوشت، سبزی، لوبیا'},
  {name:'حلیم',emoji:'🥣',description:'حلیم گندم با گوشت و دارچین!',mood:['winter','random'],reason:'حلیم صبحانه پادشاهیه!',ingredients:'گندم، گوشت، دارچین، شکر'},
  {name:'کوکو سیب‌زمینی',emoji:'🥔',description:'کوکو پر از سیب‌زمینی و جعفری!',mood:['lazy','healthy'],reason:'کوکو سیب‌زمینی مثل کتلت ولی بهتره!',ingredients:'سیب‌زمینی، تخم‌مرغ، جعفری، زردچوبه'},
  {name:'املت',emoji:'🍳',description:'املت ساده یا با قارچ و گوجه!',mood:['lazy','hungry'],reason:'املت سریع‌ترین غذای دنیاست!',ingredients:'تخم‌مرغ، گوجه‌فرنگی، قارچ'},
  {name:'خوراک قارچ',emoji:'🍄',description:'قارچ با سیر و جعفری!',mood:['healthy','lazy'],reason:'قارچ خوراکِ رژیمیِ خوشمزه‌ست!',ingredients:'قارچ، سیر، جعفری، زیتون'},
  {name:'سوپ قارچ',emoji:'🥣',description:'سوپِ قارچ با خامه!',mood:['winter','healthy'],reason:'سوپ قارچ مثل کرمِ لباس‌های گرمه!',ingredients:'قارچ، خامه، پیاز، سیب‌زمینی'},
  {name:'شله‌زرد',emoji:'🍮',description:'دسرِ زعفرانی با هل و خلال!',mood:['sad','party'],reason:'وقتی حالت بده، شله‌زرد شیرین می‌تونه خنده بیاره رو لبت!',ingredients:'برنج، شکر، زعفران، هل، خلال پسته'},
  {name:'کتلت',emoji:'🥘',description:'کتلت سیب‌زمینی با تخم‌مرغ!',mood:['lazy','hungry'],reason:'کتلت غذای سریع و خوشمزه‌ست!',ingredients:'سیب‌زمینی، تخم‌مرغ، پیاز، نعنا داغ'},
  {name:'میرزا قاسمی',emoji:'🍆',description:'بادمجان با سیر و تخم‌مرغ!',mood:['party','spicy'],reason:'غذای شمالی که مهمونا رو دیوونه می‌کنه!',ingredients:'بادمجان، سیر، تخم‌مرغ، گوجه‌فرنگی'},
  {name:'ماکارونی با سس',emoji:'🍝',description:'ماکارونی ساده با سس کچاپ!',mood:['lazy'],reason:'بجوشون، سس بریز، بخور. حتی پیاز هم لازم نیست خرد کنی!',ingredients:'ماکارونی، سس کچاپ، کمی نمک'},
  {name:'خورشت به',emoji:'🍐',description:'به با گوشت و زعفران!',mood:['fall','party'],reason:'خورشت به مخصوص پاییزه!',ingredients:'به، گوشت، زعفران، شکر'},
  {name:'خورشت سیب',emoji:'🍎',description:'سیب با گوشت و دارچین!',mood:['fall','party'],reason:'خورشت سیب ترش و شیرین و عجیبه!',ingredients:'سیب، گوشت، دارچین، آبلیمو'},
  {name:'شیرینی‌پلو',emoji:'🍚',description:'برنج با خلال پسته و زرشک!',mood:['party','random'],reason:'شیرینی‌پلو برای مهمونی‌های خاص!',ingredients:'برنج، خلال پسته، خلال بادام، زرشک، زعفران'},
  {name:'رشته‌پلو',emoji:'🍚',description:'برنج با رشته و کشمش!',mood:['party','random'],reason:'رشته‌پلو سنتی ایرانیه!',ingredients:'برنج، رشته، کشمش، پیاز داغ'},
  {name:'ماش‌پلو',emoji:'🍚',description:'برنج با ماش و سبزی!',mood:['healthy','random'],reason:'ماش برای سلامتی گواردهات عالیه!',ingredients:'برنج، ماش، سبزی، پیاز'},
  {name:'اسفناج‌پلو',emoji:'🥬',description:'برنج با اسفناج و گوشت!',mood:['healthy','winter'],reason:'اسفناج پلو برای قوی شدنه!',ingredients:'برنج، اسفناج، گوشت چرخ‌کرده، پیاز'},
  {name:'خورشت زرشک',emoji:'🍇',description:'زرشک با گوشت و بادمجان!',mood:['party','random'],reason:'خورشت زرشک خیلی خاص و خوشمزه‌ست!',ingredients:'زرشک، گوشت، بادمجان، پیاز'},
  {name:'خورشت آلو',emoji:'🍑',description:'آلو خشک با گوشت و سیب‌زمینی!',mood:['random','winter'],reason:'خورشت آلو شیرین و ترش و عجیبه!',ingredients:'آلو خشک، گوشت، سیب‌زمینی، پیاز'},
  {name:'پیازچه‌پلو',emoji:'🍚',description:'برنج با پیازچه و تخم‌مرغ!',mood:['spring','healthy'],reason:'پیازچه‌پلو خوراکی بهاره!',ingredients:'برنج، پیازچه، تخم‌مرغ، پیاز'},
  {name:'خورشت خلال',emoji:'🍲',description:'خلال پسته و بادام با گوشت!',mood:['party','random'],reason:'خورشت خلال فقط واسه مهمونی‌های خاص!',ingredients:'خلال پسته، خلال بادام، گوشت، زعفران'},
  {name:'خورشت کدو',emoji:'🥒',description:'کدو سبز با گوشت و نعنا!',mood:['summer','healthy'],reason:'کدو خورشتِ سبک و لطیفه!',ingredients:'کدو سبز، گوشت، نعنا، پیاز'},
  {name:'خورشت هویج',emoji:'🥕',description:'هویج با گوشت و جعفری!',mood:['healthy','random'],reason:'هویج برای چشمات خوبه!',ingredients:'هویج، گوشت، جعفری، پیاز'},
  {name:'باقلا‌پلو',emoji:'🍚',description:'برنج با باقلا و شوید!',mood:['spring','hungry'],reason:'باقلا‌پلو خوراکی بهاره و مقوی!',ingredients:'برنج، باقلا، شوید، تخم‌مرغ'},
  {name:'خورشت ریواس',emoji:'🍲',description:'ریواس با گوشت و شکر!',mood:['spring','random'],reason:'ریواس خورشتِ ترش و بهاریه!',ingredients:'ریواس، گوشت، شکر، پیاز'},
  {name:'خورشت غوره',emoji:'🍇',description:'غوره با گوشت و سیر!',mood:['spring','random'],reason:'غوره خورشتِ خیلی ترش و خوشمزه‌ست!',ingredients:'غوره، گوشت، سیر، پیاز'},
  {name:'سمنو',emoji:'🍮',description:'سمنو گندم با آرد و شکر!',mood:['random','party'],reason:'سمنو شیرینی سنتی عید نوروزه!',ingredients:'گندم، آرد، شکر، هل'},
  {name:'زولبیا و بامیه',emoji:'🍩',description:'زولبیا و بامیه شیرین و چسبناک!',mood:['random','party'],reason:'زولبیا و بامیه برای ماه رمضانه!',ingredients:'آرد، ماست، شکر، زعفران'},
  {name:'نان برنجی',emoji:'🍪',description:'شیرینی خشک با هل و زعفران!',mood:['random','party'],reason:'نان برنجی سوغاتی اصفهانه!',ingredients:'آرد، شکر، هل، زعفران'},
  {name:'باقلوا',emoji:'🍰',description:'باقلوا با گردو و شربت!',mood:['party','random'],reason:'باقلوا شیرینی ترکیه‌ای که ایرانی‌ها هم عاشقشن!',ingredients:'خمیر فیلو، گردو، شربت، هل'},
  {name:'ماست و خیار',emoji:'🥒',description:'ماست با خیار و سیر و گردو!',mood:['summer','healthy'],reason:'ماست و خیار برای تابستون عالیه!',ingredients:'ماست، خیار، سیر، گردو'},
  {name:'دوغ و نون',emoji:'🥛',description:'دوغ محلی با نون تازه!',mood:['summer','lazy'],reason:'دوغ و نون ساده‌ترین غذای تابستونه!',ingredients:'دوغ، نون، گیاه کوهی'},
  {name:'خورشت کنگر',emoji:'🍲',description:'کنگر با گوشت و لیمو!',mood:['spring','healthy'],reason:'کنگر برای کبدت خیلی خوبه!',ingredients:'کنگر، گوشت، لیمو عمانی، پیاز'},
  {name:'خورشت آنغوزه',emoji:'🍲',description:'آنغوزه با گوشت و گوجه!',mood:['random','winter'],reason:'آنغوزه خورشتِ بادیه‌نشین‌هاست!',ingredients:'آنغوزه، گوشت، گوجه‌فرنگی، پیاز'}
];

function getFoodsByMood(mood) {
    if (mood === 'random') return foodsData;
    return foodsData.filter(function(food) { return food.mood && food.mood.includes(mood); });
}

function getRandomFood(mood) {
    var filtered = getFoodsByMood(mood);
    if (filtered.length === 0) return null;
    
    var index;
    do {
        index = Math.floor(Math.random() * filtered.length);
    } while (index === lastIndex && filtered.length > 1);
    
    lastIndex = index;
    return filtered[index];
}

function displayFood(food) {
    foodDisplay.innerHTML = '<div class="food-card">' +
        '<div class="food-emoji">' + food.emoji + '</div>' +
        '<div class="food-name">' + food.name + '</div>' +
        '<div class="food-description">' + food.description + '</div>' +
        '<div class="food-reason">' + food.reason + '</div>' +
        '<div class="food-ingredients">مواد لازم: ' + food.ingredients + '</div>' +
    '</div>';
}

function showLoading() {
    foodDisplay.innerHTML = '<div class="food-placeholder"><p>دارم دنبال غذا می‌گردم... 🔍</p></div>';
}

function getRandomFact() {
    return facts[Math.floor(Math.random() * facts.length)];
}

function showRandomFood(mood) {
    showLoading();
    
    setTimeout(function() {
        var food = getRandomFood(mood);
        if (!food) {
            foodDisplay.innerHTML = '<div class="food-placeholder"><p>برای این حالت غذایی پیدا نشد!</p></div>';
            return;
        }
        
        displayFood(food);
        randomBtn.style.display = 'block';
        factBox.textContent = getRandomFact();
    }, 300);
}

moodBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
        moodBtns.forEach(function(b) { b.classList.remove('active'); });
        this.classList.add('active');
        currentMood = this.dataset.mood;
        showRandomFood(currentMood);
    });
});

randomBtn.addEventListener('click', function() {
    if (currentMood) {
        showRandomFood(currentMood);
    }
});

document.addEventListener('DOMContentLoaded', function() {
    factBox.textContent = getRandomFact();
    randomBtn.style.display = 'none';
});
