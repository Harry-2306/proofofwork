import { redirect } from "next/navigation";
import { fetchdata, log } from "../dbactions";
import React from 'react'


const page = async ({ params }) => {
    const { slug } = await params


    var url = await fetchdata(slug)
    log(typeof (url))
    if (url != null || url != undefined) {
         redirect(url)
    } else {
        redirect("/")
    }


}

export default page
