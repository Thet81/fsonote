// checkString.js

function checkString (strOne, strTwo) {
	for (let i = 0; i < strOne.length; i++) {
		for (let j = 0; j < strTwo.length; j++) {
			console.log(strOne[i],strTwo[j])
		}
	}
}

checkString('abcd','bc')