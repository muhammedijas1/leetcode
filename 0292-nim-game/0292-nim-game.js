/**
 * @param {number} n
 * @return {boolean}
 */
var canWinNim = function(n) {
    if(n <= 3 || n % 4 !== 0){
        return true
    }else {
        return false
    }
};