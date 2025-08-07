import NextAuth from "next-auth";
import Github from 'next-auth/providers/github'
import Google from 'next-auth/providers/google'
import Apple from "next-auth/providers/apple"
import Twitter from "next-auth/providers/twitter"
import Facebook from "next-auth/providers/facebook"
import Linkedin from "next-auth/providers/linkedin"


export const {handlers ,signIn,signOut,auth}= NextAuth({
    providers:[Github({clientId:process.env.AUTH_GITHUB_ID,
        clientSecret:process.env.AUTH_GITHUB_SECRET}),
        Google,
        Apple,
        Twitter,
        Facebook,
        Linkedin]
})