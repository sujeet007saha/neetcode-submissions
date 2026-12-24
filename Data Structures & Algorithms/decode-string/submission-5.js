class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    decodeString(s) {

        const charStack = [];
        const numStack = [];
        let temp = '';
        let result = '';

        for (let i = 0; i < s.length; i++) {
            let cnt = 0;
            if (!isNaN(s[i])) {
                while (!isNaN(s[i])) {
                    cnt = cnt * 10 + (s[i] - '0');
                    i++;
                }
                numStack.push(cnt);
                i--;
            } else if (s[i] === ']') {
                temp = '';

                cnt = numStack.pop();
                while (charStack[charStack.length - 1] !== '[') {
                    temp = charStack.pop() + temp;
                }
                charStack.pop();

                result = temp.repeat(cnt);
                
                for (const res of result) {
                    charStack.push(res);
                }
                result = '';
            } else {
                charStack.push(s[i]);
            }
        }

        while (charStack.length > 0) {
            result = charStack.pop() + result;
        }

        return result;
    }
}
