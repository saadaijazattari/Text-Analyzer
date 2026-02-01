
function showUI(otherChar,totalAlp,vowel,smallAlp,bigAlp,alphabet,Num){
  let resultBox=document.querySelector('#resultBox')
  resultBox.innerHTML=`
  <span class="bg-teal-500 text-white px-3 py-1 rounded-full font-semibold">Total: ${totalAlp}</span>
  <span class="bg-blue-500 text-white px-3 py-1 rounded-full font-semibold">Vowels: ${vowel}</span>
  <span class="bg-indigo-500 text-white px-3 py-1 rounded-full font-semibold">Alphabets: ${alphabet}</span>
  <span class="bg-green-500 text-white px-3 py-1 rounded-full font-semibold">Numbers: ${Num}</span>
  <span class="bg-purple-500 text-white px-3 py-1 rounded-full font-semibold">Capital: ${bigAlp}</span>
  <span class="bg-pink-500 text-white px-3 py-1 rounded-full font-semibold">Small: ${smallAlp}</span>
  <span class="bg-gray-500 text-white px-3 py-1 rounded-full font-semibold">Others: ${otherChar}</span>`
  inputValue=document.querySelector('textarea').value=''

}



function GetResult(){
  let vowel=0
  let totalAlp=0
  let smallAlp=0
  let bigAlp=0
  let Num=0
  let otherChar=0
  let alphabet=0

  let inputValue=document.querySelector('textarea').value.trim()
  if(!inputValue) return
  let split=inputValue.split('').filter(elem => elem!==" ")
  split.forEach((char)=>{
    let code = char.charCodeAt(0);
    if(code >= 65 && code <= 90){
       bigAlp++
       totalAlp++
       alphabet++
       if("AEIOU".includes(char)) vowel++
    }
    else if(code >= 97 && code <= 122){
      smallAlp++
      totalAlp++
      alphabet++
      if("aeiou".includes(char)) vowel++
    }
    else if(code >= 48 && code <= 57){
      Num++
      totalAlp++
    } else{
      otherChar++
      totalAlp++
    }
  })

  console.log(bigAlp , "big alphabets");
  console.log(smallAlp , "small alphabets");
  console.log(Num, "Numbers");
  console.log(vowel, "vowels");
  console.log(totalAlp, "Total Alphabets");
  console.log(otherChar, "Other characters");
  console.log(alphabet, "total alphabets");

  showUI(otherChar,totalAlp,vowel,smallAlp,bigAlp,alphabet,Num)
  
  
  
  
  
  
  





  
}