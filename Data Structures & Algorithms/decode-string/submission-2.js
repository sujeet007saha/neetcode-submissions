class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    decodeString(s) {

        const numStack = [];
    const charStack = [];
    let temp = "";
    let res = "";

    for (let i = 0; i < s.length; i++) {
        let cnt = 0;

        // If Digit, convert it into number and
        // push it into integer stack.
        if (!isNaN(s[i])) {
            while (!isNaN(s[i])) {
                cnt = cnt * 10 + (s[i] - '0');
                i++;
            }
            i--;
            numStack.push(cnt);
        }
        
        // If closing bracket ']' is encountered
        else if (s[i] === ']') {
            temp = "";

            cnt = numStack.pop();

            // Pop element till opening bracket '[' is not found
            // in the character stack.
            while (charStack[charStack.length - 1] !== '[') {
                temp = charStack.pop() + temp;
            }
            charStack.pop();

            // Repeating the popped string 'temp' count number of times.
            res = temp.repeat(cnt);

            // Push it in the character stack.
            for (const c of res) {
                charStack.push(c);
            }

            res = "";
        } 
        else {
            charStack.push(s[i]);
        }
    }

    // Pop all the elements, make a string and return.
    while (charStack.length > 0) {
        res = charStack.pop() + res;
    }

    return res;
    }
}
