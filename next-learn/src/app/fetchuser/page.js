export default async function User() {
    const res=await fetch("https://jsonplaceholder.typicode.com/users")
    const user=await res.json();
    console.log(user)
    return(
        <>
        <div>
            <ul>
                {user.map((u)=>(
                    <li key={u.id}>
                    <p><strong>Name</strong>:{u.name} |  <strong>Email:</strong>{u.email}</p>

                    </li>
                ))}
            </ul>
        </div>


        </>
    )
    
}