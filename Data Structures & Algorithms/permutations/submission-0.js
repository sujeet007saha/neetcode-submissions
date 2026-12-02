class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const result = [];

        function backTrack(start) {
            if (start === nums.length) {
                result.push([...nums]);
                return;
            }

            for (let i = start; i < nums.length; i++) {
                [nums[start], nums[i]] = [nums[i], nums[start]];

                backTrack(start + 1);

                [nums[start], nums[i]] = [nums[i], nums[start]];
            }
        }

        backTrack(0);

        return result;
    }
}
