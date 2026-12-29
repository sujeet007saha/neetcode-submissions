class FreqStack {
    constructor() {
        this.freqMap = new Map();
        this.setMap = new Map();
        this.maxFreq = 0;
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        if (!this.freqMap.has(val)) {
            this.freqMap.set(val, 1);
        } else {
            this.freqMap.set(val, this.freqMap.get(val) + 1);
        }

        let freq = this.freqMap.get(val);
        this.freqMap.set(val, freq);

        if (freq > this.maxFreq) {
            this.maxFreq = freq;
        }

        if (!this.setMap.has(freq)) {
            this.setMap.set(freq, [val]);
        } else {
            const tmp = this.setMap.get(freq);
            tmp.push(val);
            this.setMap.set(freq, tmp);
        }
    }

    /**
     * @return {number}
     */
    pop() {
        let tmp = this.setMap.get(this.maxFreq);
        let top = tmp[tmp.length - 1];
        tmp.pop();

        this.setMap.set(this.maxFreq, tmp);

        if (this.freqMap.has(top)) {
            this.freqMap.set(top, this.freqMap.get(top) - 1);
        }

        if (this.setMap.get(this.maxFreq).length === 0) {
            this.maxFreq--;
        }
        return top;
    }
}

/**
 * Your FreqStack object will be instantiated and called as such:
 * var obj = new FreqStack()
 * obj.push(val)
 * var param_2 = obj.pop()
 */
