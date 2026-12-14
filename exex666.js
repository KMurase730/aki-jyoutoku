alert('Hello,Murase!');
alert(1+1);
alert(Math.sqrt(1+1));
alert(Math.sqrt(2)+Math.sqrt(3))
alert(1/0)
alert(0/0)

alert(2+3)
alert('2'+'3')
alert(Number('2')+Number('3'))
alert('2'+3)
alert(Number('2')+3)

// 6.1
function sayhello61() {
    alert('Hello, Function!');
}

// 6.4
var who64 = 'world';
function sayhello64() {
    alert('Hello, ' + who64 + '!');
}
function taro64() {
    who64 = '太郎';
}
function hanako64() {
    who64 = '花子';
}

// 6.5
var who65 = 'world';
function sayhello65() {
    alert('Hello, ' + who65 + '!');
}
function kita65() {
    alert(who65 + 'が来た');
}
function taro65() {
    who65 = '太郎';
    kita65();
}
function hanako65() {
    who65 = '花子';
    kita65();
}

// 6.6・6.7
var who66 = 'world';
function sayhello66() {
    alert('Hello, ' + who66 + '!');
}
function someone(x) {
    who66 = x;
}

// 6-8
function sayhello68() {
    alert('Hello, ' + document.getElementById('who68').innerHTML + '!');
}
function taro68() {
    document.getElementById('who68').innerHTML = '太郎';
}
function hanako68() {
    document.getElementById('who68').innerHTML = '花子';
}

// 6-10
function gazo610() {
    document.getElementById('who610').innerHTML =
        '<img src="./image/denkyuu.png" alt="オン">';
}

// 6-11
function txtchange1() {
    document.getElementById('txt1').innerHTML = 'ナンバーワン！';
}

// 6-12
function imgchange1() {
    document.getElementById('logo').src = './image/jyosaijyo.jpg';
}
function imgback1() {
    document.getElementById('logo').src = './image/jyosairogo.jpg';
}

// 6-14
function changePhoto() {
    document.getElementById('myphoto').innerHTML =
        '<img src="./image/46984_0.jpg" alt="自分の写真(変な顔)" width="300">';
}
function returnPhoto() {
    document.getElementById('myphoto').innerHTML =
        '<img src="./image/46983_0.jpg" alt="自分の写真(まじめ)" width="300">';
}

// 6-15
function hyoji() {
var str = "一文字ずつ表示します。";
var cnt = document.timer.moji.value.length;
if ( cnt < 11 ) {
document.timer.moji.value = str.substr(0,cnt+1);
}
else {
document.timer.moji.value = "";
}
}
function startfnc() {
setInterval("hyoji()",1000);
}

// 6-16
function mes() {
alert("3秒経ちました！");
}

// 6-17
function hyoji17() {
var str17 = "一文字ずつ表示します。";
var cnt17 = document.timer17.moji17.value.length;
if ( cnt17 < 11 ) {
document.timer17.moji17.value = str17.substr(0,cnt17+1);
}
else {
document.timer17.moji17.value = "";
}
setTimeout("hyoji17()",1000);
}

// 6-18
function change618() {
document.getElementById('pic618').src = "./image/denkyuu.png";
setTimeout("back618()", 3000);
}
function back618() {
document.getElementById('pic618').src = "./image/syoutoudenkyuu.png";
}

// 7-1
function sayhello71() {
alert('Hello, ' + document.getElementById('who71').value + '!');
}

// 7-2
function add() {
var x = Number(document.getElementById('input1').value);
var y = Number(document.getElementById('input2').value);
alert(x+y);
}

// 7-3
function bmi73() {
var h = Number(document.getElementById('height73').value) / 100;
var w = Number(document.getElementById('weight73').value);
alert(w / h / h);
}

// 7-4
function nazo74() {
if (document.getElementById('answer74').value == '夢') {
alert('あたり！');
}
}

// 7-5
function nazo75() {
if (document.getElementById('answer75').value == '夢') {
alert('あたり！');
} else {
alert('はずれ！');
}
}

// 7-6
function nazo76() {
if (document.getElementById('answer76').value != '夢') {
alert('はずれ！');
} else {
alert('あたり！');
}
}

// 7-7
function nazo77() {
if (document.getElementById('answer77').value = '夢') {
alert('あたり！');
} else {
alert('はずれ！');
}
}

// 7-8
function nazo78() {
if (document.getElementById('answer78').value == '夢') {
alert('あたり！');
} else {
alert('はずれ！');
}
}

// 7-9
function nazo79() {
var a = document.getElementById('answer79').value;
if (a == '夢' || a == 'ゆめ') {
alert('あたり！');
} else {
alert('はずれ！');
}
}

// 7-10
function bmi710() {
var h = Number(document.getElementById('height710').value) / 100;
var w = Number(document.getElementById('weight710').value);
var bmi = w / h / h;
if (bmi < 18.5) {
alert(bmi + ' 低体重');
} else if (bmi < 25) {
alert(bmi + ' 普通');
} else {
alert(bmi + ' 肥満');
}
}

// 7-11
function uruu711() {
var y = Number(document.getElementById('year711').value);
if (y % 400 == 0) {
alert('閏年');
} else if (y % 100 == 0) {
alert('平年');
} else if (y % 4 == 0) {
alert('閏年');
} else {
alert('平年');
}
}

// 6-9
function gazo69() {
    document.getElementById('who69').innerHTML =
        '<img src="./image/destroy.png" alt="デストロイモード" width="300">';
}
