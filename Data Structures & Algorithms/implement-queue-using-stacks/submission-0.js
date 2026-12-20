class MyQueue {
    constructor() {
        this.input = [];
        this.output = [];
    }

    /**
     * @param {number} x
     * @return {void}
     */
    push(x) {
        this.input.push(x);
    }

    shiftStack() {
        if (this.output.length === 0) {
            while (this.input.length > 0) {
                this.output.push(this.input.pop());
            }
        }
    }

    /**
     * @return {number}
     */
    pop() {
        this.shiftStack();
        return this.output.pop();
    }

    /**
     * @return {number}
     */
    peek() {
        this.shiftStack();
        return this.output[this.output.length-1];
    }

    /**
     * @return {boolean}
     */
    empty() {
        return this.input.length === 0 && this.output.length === 0;
    }
}

/**
 * Your MyQueue object will be instantiated and called as such:
 * var obj = new MyQueue()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.peek()
 * var param_4 = obj.empty()
 */
