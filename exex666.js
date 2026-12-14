// 練習問題6.1
function sayhello61() {
    alert('Hello, Function!');
}

// 練習問題6.4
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

// 練習問題6.5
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

// 練習問題6.6・6.7
var who66 = 'world';
function sayhello66() {
    alert('Hello, ' + who66 + '!');
}
function someone(x) {
    who66 = x;
}

// 練習問題6-8
function sayhello68() {
    alert('Hello, ' + document.getElementById('who68').innerHTML + '!');
}
function taro68() {
    document.getElementById('who68').innerHTML = '太郎';
}
function hanako68() {
    document.getElementById('who68').innerHTML = '花子';
}

// 練習問題6-10
function gazo610() {
    document.getElementById('who610').innerHTML =
        '<img src="./image/bulbon.gif" alt="オン">';
}

// 練習問題6-11
function txtchange1() {
    document.getElementById('txt1').innerHTML = 'ナンバーワン！';
}

// 練習問題6-12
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

//6-15
function hyoji() {
var str = "一文字ずつ表示します。";
var cnt = document.timer.moji.value.length;
if ( cnt < 11 ) {document.timer.moji.value = str.substr(0,cnt+1); }
else {document.timer.moji.value = ""; } }
function startfnc() {setInterval("hyoji()",1000); 

}

//6-16
function mes() {
alert("3秒経ちました！");
    
}

// 練習問題6-15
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

// 練習問題6-16
function mes() {
alert("3秒経ちました！");
}

// 練習問題6-17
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

// 練習問題7-1
function sayhello71() {
alert('Hello, ' + document.getElementById('who71').value + '!');
}

// 練習問題7-2
function add() {
var x = document.getElementById('input1').value;
var y = document.getElementById('input2').value;
alert(x+y);
}

// 練習問題7-4
function nazo() {
if (document.getElementById('answer').value == '夢') {
alert('あたり！');
}
}

// 練習問題7-7
function nazo77() {
if (document.getElementById('answer77').value = '夢') {
alert('あたり！');
} else {
alert('はずれ！');
}
}
