/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) {
    let count = [];

    for(let i = 0;i < jewels.length;i++){
        for(let j = 0;j < stones.length;j++){
            if(jewels[i].includes(stones[j])){
                count.push(stones[j])
            }
        }
    }

    return count.length
};