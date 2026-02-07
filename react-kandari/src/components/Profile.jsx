function Profile() {
    return (
        <div>
            <h1>Profile card challenge</h1>
            <ProfileCard
            name="Alice"
            age={30}
            greeting={
                <div>
                    <strong>Hi Alica, have a wonderful day! </strong>
                </div>
            
            }
            > 
           <p>Hobbies: Reading, Hiking</p>
           <button>Contatct</button>
           </ProfileCard>

           <ProfileCard
           name="Bob"
           age={25}
           greeting={
            <div>
                <strong> Hello Bob, keep up great work!</strong>
            </div>
           }
           >
            <p>Hobbies: Gaming, Cooking</p>
            <button>Contact</button>
            </ProfileCard>
            </div>
            );
            }

            export default Profile;


            function ProfileCard({name, age, greeting,children}) {
                // const {name, age, greeting,children} = props;
                return(
                    <>
                    <h2> Name: {name}</h2>
                    <p>Age:{age}</p>
                    <p>{greeting}</p>
                    <div>{children}</div>
                    </>
                );
            }