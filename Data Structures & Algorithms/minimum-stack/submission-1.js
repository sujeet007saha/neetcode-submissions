class MinStack {
    constructor() {
        this.stack = [];
        this.min = [];
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        if (this.stack.length === 0) {
            this.stack.push(val);
            this.min = val;
        } else if (val > this.min) {
            this.stack.push(val);
        } else {
            const newMinVal = 2 * val - this.min;
            this.stack.push(newMinVal);
            this.min = val;
        }
    }

    /**
     * @return {void}
     */
    pop() {
        if (this.stack.length === 0) {
            return;
        }
        let removed = this.stack.pop();
        if (removed < this.min) {
            this.min = 2 * this.min - removed;
        }
    }

    /**
     * @return {number}
     */
    top() {
        let top = this.stack[this.stack.length - 1];

        if (top < this.min) {
            return this.min;
        }
        return top;
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.min;
    }
}
