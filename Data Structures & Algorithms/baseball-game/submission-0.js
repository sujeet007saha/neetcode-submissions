class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        let sum = 0;
        const stack = [];

        for (let op of operations) {
            if (op === 'C') {
                let del = stack.pop();
                sum -= del;
            } else if (op === '+') {
                let a = stack.pop();
                let b = stack.pop();
                sum += a + b;
                stack.push(b);
                stack.push(a);
                stack.push(a+b);
            } else if (op === 'D') {
                let top = stack.pop();
                sum += top*2;
                stack.push(top);
                stack.push(top*2);
            } else {
                sum += Number(op);
                stack.push(Number(op));
            }
        }

        return sum;
    }
}
