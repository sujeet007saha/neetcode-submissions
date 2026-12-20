class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        const map = {
            '(' : ')',
            '{' : '}',
            '[' : ']'
        }

        for (const char of s) {
            if (map[char]) {
                stack.push(char);
            } else {
                let lastOpenedParanthesis = stack.pop();
                if (lastOpenedParanthesis === undefined || map[lastOpenedParanthesis] !== char) {
                    return false;
                }
            }
        }

        return stack.length === 0;
    }
}
