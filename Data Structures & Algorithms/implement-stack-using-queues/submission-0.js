class MyStack {
    constructor() {
        this.input = [];
    }

    /**
     * @param {number} x
     * @return {void}
     */
    push(x) {
        this.input.push(x);
    }

    /**
     * @return {number}
     */
    pop() {
        return this.input.pop();
    }

    /**
     * @return {number}
     */
    top() {
        return this.input[this.input.length - 1];
    }

    /**
     * @return {boolean}
     */
    empty() {
        return this.input.length === 0;
    }
}

/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
