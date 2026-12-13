
"use strict";
var KEY="tousi077",board=Array(9).fill(""),over=false,aiThinking=false;
var score={x:0,o:0,d:0},difficulty="hard";
try{var s=JSON.parse(localStorage.getItem(KEY)||"{}");
  if(s.score)score=s.score;if(s.difficulty)difficulty=s.difficulty;}catch(e){}
function $(id){return document.getElementById(id);}
function save(){try{localStorage.setItem(KEY,JSON.stringify({score:score,difficulty:difficulty}));}catch(e){}}
var LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function winnerOf(b){
  for(var i=0;i<LINES.length;i++){var L=LINES[i];
    if(b[L[0]]&&b[L[0]]===b[L[1]]&&b[L[1]]===b[L[2]])return{player:b[L[0]],line:L};}
  return b.every(function(c){return c;})?{player:"draw",line:[]}:null;
}
// Minimax with alpha-beta pruning. O maximises, X minimises.
// Depth-aware scores make the AI win as fast as possible and lose as slowly as possible.
function minimaxTurn(b,depth,alpha,beta,oTurn){
  var w=winnerOf(b);
  if(w)return w.player==="O"?10-depth:w.player==="X"?depth-10:0;
  var best=oTurn?-Infinity:Infinity;
  for(var i=0;i<9;i++){
    if(b[i])continue;
    b[i]=oTurn?"O":"X";
    var v=minimaxTurn(b,depth+1,alpha,beta,!oTurn);
    b[i]="";
    if(oTurn){best=Math.max(best,v);alpha=Math.max(alpha,v);}
    else{best=Math.min(best,v);beta=Math.min(beta,v);}
    if(beta<=alpha)break;
  }
  return best;
}
function bestMove(){
  var best=-Infinity,moves=[];
  for(var i=0;i<9;i++){
    if(board[i])continue;
    board[i]="O";
    var v=minimaxTurn(board,0,-Infinity,Infinity,false);
    board[i]="";
    if(v>best){best=v;moves=[i];}else if(v===best)moves.push(i);
  }
  return moves[Math.floor(Math.random()*moves.length)];
}
function aiChoose(){
  var empty=board.map(function(c,i){return c?"":i;}).filter(function(v){return v!=="";});
  if(difficulty==="easy")return empty[Math.floor(Math.random()*empty.length)];
  if(difficulty==="medium"&&Math.random()<0.35)return empty[Math.floor(Math.random()*empty.length)];
  return bestMove();
}
function render(winLine){
  $("board").innerHTML=board.map(function(c,i){
    return '<button class="cell '+c.toLowerCase()+((winLine&&winLine.indexOf(i)>=0)?" win":"")+
      '" data-cell="'+i+'" '+(c||over||aiThinking?"disabled":"")+
      ' aria-label="Cell '+(i+1)+(c?", "+c:", empty")+'">'+c+"</button>";
  }).join("");
  Array.prototype.forEach.call(document.querySelectorAll("[data-cell]"),function(b){
    b.onclick=function(){playerMove(+b.getAttribute("data-cell"));};});
  $("scoreX").textContent=score.x;$("scoreO").textContent=score.o;$("scoreD").textContent=score.d;
}
function finish(w){
  over=true;
  if(w.player==="X"){score.x++;$("status").textContent="You win! X takes the round.";}
  else if(w.player==="O"){score.o++;$("status").textContent="AI wins. O takes the round.";}
  else{score.d++;$("status").textContent="Draw. Nobody blinks.";}
  save();render(w.line);
}
function playerMove(i){
  if(over||aiThinking||board[i])return;
  board[i]="X";$("lastMove").textContent="You played cell "+(i+1)+".";
  var w=winnerOf(board);if(w)return finish(w);
  render();aiTurn();
}
function aiTurn(){
  aiThinking=true;$("status").textContent="AI is thinking…";render();
  setTimeout(function(){
    var i=aiChoose();board[i]="O";aiThinking=false;
    $("lastMove").textContent="AI ("+difficulty+") played cell "+(i+1)+".";
    var w=winnerOf(board);if(w)return finish(w);
    $("status").textContent="Your move, X.";render();
  },350);
}
function newRound(aiStarts){
  board=Array(9).fill("");over=false;aiThinking=false;
  $("lastMove").textContent="";
  if(aiStarts){render();aiTurn();}
  else{$("status").textContent="Your move, X.";render();}
}
$("newRound").onclick=function(){newRound(false);};
$("aiFirst").onclick=function(){newRound(true);};
$("resetScore").onclick=function(){score={x:0,o:0,d:0};save();render();};
$("difficulty").value=difficulty;
$("difficulty").addEventListener("change",function(){difficulty=this.value;save();});
render();
