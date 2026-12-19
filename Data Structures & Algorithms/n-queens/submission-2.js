class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n) {
        const board = Array.from({length: n}, () => Array(n).fill('.'));
        const result = [];
        const columns = new Set();
        const leftDiagonals = new Set();
        const rightDiagonals = new Set();

        function backTrack(row) {

            if (row === n) {
                result.push(board.map(item => item.join('')));
                return;
            }
            for (let col = 0; col < n; col++) {
                if(columns.has(col) || leftDiagonals.has(row-col) || rightDiagonals.has(row+col)) {
                    continue;
                }

                columns.add(col);
                leftDiagonals.add(row-col);
                rightDiagonals.add(row+col);
                board[row][col] = 'Q';
                //backtrack
                backTrack(row + 1);
                
                columns.delete(col);
                leftDiagonals.delete(row-col);
                rightDiagonals.delete(row+col);
                board[row][col] = '.';
            }
        }

        backTrack(0);
        return result;
    }
}
