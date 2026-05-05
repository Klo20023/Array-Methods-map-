const users = [
	{firstName: "Alice", lastName: "Johnson", points: 120},
	{firstName: "Bob", lastName: "Smith", points: 99},
	{firstName: "Charlie", lastName: "Brown", points: 180}
];


const test = users.map(function(user){
	let MembershipStatus = ''
	if(user.points > 100){
		MembershipStatus = 'Premium' 
	} else{
		MembershipStatus = 'Standard'
	}


	return {
		FullName : user.firstName + user.lastName,
		MembershipStatus 
	}
})