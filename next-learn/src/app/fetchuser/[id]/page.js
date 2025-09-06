export default async function User({params}) {
    const res=await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);
    const user=await res.json();
    console.log(user)
    return(
        <>
        <div>
            <h1>User details</h1>
            <p><strong>Name:</strong>{user.name}</p>
             <p><strong>Email:</strong>{user.email}</p>
        </div>


        </>
    )
    
}