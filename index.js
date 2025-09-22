// console.log("Hello");

// // document.getElementById("hello").textContent="Welcome"
// // document.getElementById("laghave").textContent="Laghave"


// let x;
// x=10;
// console.log(x)

// // let name="Harhh"
// // let na="Laghave"
// // document.getElementById("ex").textContent=`Your Name is ${name}`;
// // document.getElementById("ep").textContent=`Name Is : ${na}`;


// let students=30;
// // students+=2;
// // students-=2;
// // students*=2;
// // students/=2;

// students=students+1;
// console.log(students);

// let s=1+2*6-7%7;
// console.log(s); 

// document.getElementById("btn1").onclick=function()
// {  
//     let h=document.getElementById("text").value;
//     console.log(h);
//     document.getElementById("hello").textContent=`Hello ${h}`;

// }

// let r=window.prompt("enter age ");
// r=Number(r);

// //number
// //string                    //these are different typeconversion
// //boolean

// r++;
// console.log(r);
// console.log(typeof (r));

// //constant:Whose value cannot change

// const pi=3.14;
// let radius;
// let circumference;

// document.getElementById("btn2").onclick=function(){
//     radius=document.getElementById("input").value;
//     radius=Number(radius);
//     circumference=2*pi*radius;
//     console.log(circumference);
//     document.getElementById("res").textContent=circumference+"cm";


// }
// const label=document.getElementById("label");
// const inc=document.getElementById("in");
// const re=document.getElementById("re");
// const de=document.getElementById("de");
// let count=0;
// document.getElementById("in").onclick=function()
// {   
//     count++;
//     document.getElementById("label").textContent=count;
// }

// document.getElementById("re").onclick=function()
// {   count=0;
    
//     document.getElementById("label").textContent=count;
// }

// document.getElementById("de").onclick=function()
// {   
//     count--;
//     document.getElementById("label").textContent=count;
// }

// //math library properties 

// let xq=10.99;
// let q=9;
// // xq=Math.floor(xq)
// // xq=Math.ceil(xq)
// // xq=Math.max(xq,q)
// // xq=Math.round(xq);
// // xq=Math.min(xq,q);

// //many functions in math to read
// console.log(xq);



//loops : use to print the statement of one type in multiple times

//1)for loop 2)while loop 3)do while loop 

// for(let iy=0;iy<=5;iy++)
// {
//     console.log(iy);
// }

// for(let i=0;i<=4;i++)
// {
//     if(i==3)
//     {
//         continue;

//     }
//     else{
//         console.log(i);
//     }
// }


// function getdata()
// {
//     let p=new Promise(res,reject);

    
// }

//promise:it is a object which represent success or failure of asynchronous operation
//asynchronous operation perform operation parallely
//3 states:
//1.Pending 2.fulfilled 3.rejected

//we create promise object the two inbuilt function is made resolve and reject

//if sucess then resolve otherwise reject

//if promise object is resolved then is used
//if promise object is reject catch is used


document.getElementById("btn1").addEventListener("click",()=>{
    let p=fetch("https://jsonplaceholder.typicode.com/todos");//fetch is browser function it return promise object
    //if success then fetch will call resolve otherwise it will call reject
    console.log(p)//fetch give promise object
    p.then((response)=>{
        console.log(response);
        let p2=response.json();//it will return the promise object
        // p2.then((result)=>{
        //     console.log(result)
        // })
        console.log(p2);
         p2.then((result)=>{
             console.log(result)
              let ta=document.getElementById("tbody")
         ta.innerHTML="";
         result.forEach(task => {
            let row=`<tr>
             <td>${ta.userId}</td>
             
             <td>${ta.title}</td>
             <td>${ta.completed}</td>
         </tr>`

         ta.innerHTML+=row
         });
        })

        
         

    }) //if fetch is successful the fetch will call resolve and we can know if resolve is called with then

       
    //await will not execute till the fetch is completed .await is valid in async function only
    //await will return response directly not.It will not return promise

    //fetch,await,async-assign3

   


});
