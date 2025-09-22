async function getDog()
{

 const url = "https://dog.ceo/api/breeds/image/random";

    try{
        const response=await fetch(url);
        if(!response.ok) throw new Error("image Not Found");

        const data=await response.json();
        document.getElementById("dog").innerHTML=`
        <img src="${data.message}" alt="Random Dog" />
        `;
    }
    catch(error)
    {
        document.getElementById("Dog").innerHTML=`<p style="color:red;">${error.message}</p>`;
    }
}