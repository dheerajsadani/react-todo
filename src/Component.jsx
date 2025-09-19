import { useState ,useEffect} from "react";

export default function Component(props){
    let setTab = props.setTab;
    let tab = props.tab;
    const [loader,setLoader] = useState(false);
    console.log(loader);

    const [jsonData,setJsonData] = useState([]);

    useEffect(() => {
        if(tab==""){
            return;
        }
        setLoader(true);
        async function x(){
            if(tab === "photos"){
            console.log("inside fetch")
            const res = await fetch("/api/v2/list");
            const jsonData = await res.json();
            setJsonData(jsonData);  
            setLoader(false);
            }else{
            const res = await fetch('https://jsonplaceholder.typicode.com/'+tab);
            const jsonData = await res.json();
            console.log(jsonData);
            setJsonData(jsonData); 
            setLoader(false);
            }
        }
        x();
    },[tab]);

    return(
        <div style={{width:"100%"}}>
            <div style={{display:"flex" , gap:"10px" ,justifyContent:"center", marginTop:"60px",paddingBottom:"60px"}}>
                <button onClick={() => {setTab("photos")}}>photos</button>
                <button onClick={() => {setTab("posts")}}>posts</button>
                <button onClick={() => {setTab("albums")}}>albums</button>
                <button onClick={() => {setTab("comments")}}>comments</button>

                <br />
            </div>

                {/* if selected photos tab */}
            {loader ?
                (<div style={{display:"flex",width:"1500px" ,height:"300px" ,justifyContent:"center"}}>
                    <img src="https://media1.tenor.com/m/UVXNdbYGMNUAAAAd/bar-penguin.gif"></img>
                </div>
                )
                :
                (
                    <div style={{width:"100%", display:"flex", justifyContent:"center"}}>
                            {tab=== "photos" && 
                                    <div style={{display:"flex",columnGap:"3px" ,width:"1300px" , height:"100vh", flexWrap:"wrap"}}>
                                            {jsonData.map((x)=> {
                                            let url = x.download_url;                 
                                            return(
                                                <div style={{marginBottom: "1px"}}>
                                                    <img class="flip-img" style={{width:"250px" , height:"220px"}} src={url}></img>
                                                </div>
                                            );
                                            })}
                                    </div>                    
                            }

                            {tab=== "posts" &&
                                    <div style={{display:"flex", flexWrap:"wrap" , width:"40%"}}>
                                        {jsonData.map((x)=> {
                                            return(
                                                <div style={{marginBottom:"8px"}}>
                                                    <p style={{fontSize:"25px"}}>{x.body}</p>
                                                </div>
                                            );
                                        })}
                                    </div>
                            }

                            {tab=== "albums" &&
                                    <div style={{display:"flex", flexWrap:"wrap" , width:"40%"}}>
                                        {jsonData.map((x)=> {
                                            return(
                                                <div style={{marginBottom:"5px"}}>
                                                    <p style={{fontSize:"30px"}}>{x.title}</p>
                                                    <br ></br>
                                                </div>
                                            );
                                        })}
                                    </div>
                            }

                            {tab=== "comments" &&
                                    <div style={{display:"flex", flexWrap:"wrap" , width:"40%"}}>
                                        {jsonData.map((x)=> {
                                            return(
                                                <div style={{marginBottom:"6px"}}>
                                                    <p style={{fontSize:"30px"}}>{x.name}</p>
                                                    <p style={{fontSize:"20px"}}>{x.body}</p>
                                                    <br ></br>
                                                </div>
                                            );
                                        })}
                                    </div>
                            }
                    </div>
                )
            }
            
            
        </div>
    )
}