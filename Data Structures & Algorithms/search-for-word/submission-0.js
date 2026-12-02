class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const rows = board.length;
        const cols = board[0].length;

        function backTrack(row, col, index) {
            if (index === word.length) {
                return true;
            }

            if (row < 0 || row >= rows || col < 0 || col >= cols || board[row][col] !== word[index]) {
                return false;
            }

            const temp = board[row][col];
            board[row][col] = '#';

            const found = backTrack(row + 1, col, index + 1) ||
                          backTrack(row - 1, col, index + 1) ||
                          backTrack(row, col + 1, index + 1) ||
                          backTrack(row, col - 1, index + 1)

            board[row][col] = temp;
            return found;
        }

        for (let i = 0; i < rows; i++) {
            for (let j = 0; j < cols; j++) {
                if (board[i][j] === word[0] && backTrack(i, j, 0)) {
                    return true;
                }
            }
        }
        return false;
    }
}
