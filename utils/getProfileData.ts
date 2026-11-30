import { supabase } from "./supabase";

export default async function getProfileData(username:string){
let {data:userdata} = await supabase.from("accounts").select("*").eq("username",username)
if(userdata==null){
    userdata=[{
        name:"Account not found"
    }]
}
return userdata[0]
}