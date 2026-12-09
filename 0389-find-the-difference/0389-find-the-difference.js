/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */
var findTheDifference = function(s, t) {
    let arr1 = s.split("").sort()
    let arr2 = t.split("").sort()
    

    for(let i = 0;i < arr2.length;i++){
        if(arr2[i]!==arr1[i]){
        return arr2[i]
    }
    }
    
};