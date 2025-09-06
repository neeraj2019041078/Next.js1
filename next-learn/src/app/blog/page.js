 import Link from "next/link"
export default function blog(){
    return(
        <>
            <h1>Hello Blog</h1>
            <Link href="/blog/first_blog"> want to change to first blog</Link>
        </>
    )
}