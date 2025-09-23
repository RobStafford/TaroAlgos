function twoSum(nums: number[], target: number): number[] {
    let hashMap: { [key: number]: number } = {};
    for(let i = 0; i < nums.length; i++){
       const compliment = target - nums[i];
       if (compliment in hashMap) {
        return [i, hashMap[compliment]];
       }
       hashMap[nums[i]] = i;
    }
    return [];
};

function maxProfit(prices: number[]): number {
    if (prices.length < 2) return 0;
    let minBuy: number = Infinity;
    let maxProfit: number = 0;

    for (let i = 0; i < prices.length; i++){
        if (prices[i] < minBuy) {
            minBuy = prices[i];
        }
        if (maxProfit < (prices[i] - minBuy)){
            maxProfit = prices[i] - minBuy;
        }
    }
    return maxProfit;
};

function isValid(s: string): boolean {
    if (s.length === 0) return true;
    if (s.length % 2 === 1) return false;

    const pairs: Record<string, string> = {")":"(", "]":"[", "}":"{"};
    let stack: string[] = [];

    for (let i = 0; i < s.length; i++){
        if (!(s[i] in pairs)){
            stack.push(s[i]);
        } else {
            if (stack.length === 0 || stack[stack.length - 1] !== pairs[s[i]]) {
                return false;
            }
            stack.pop();
        }
    }

    return stack.length === 0;
};

function longestCommonPrefix(strs: string[]): string {
    if (strs.length === 0) return "";
    let commonPrefix: string = strs[0];

    for (let i = 1; i < strs.length; i++){
        let j = 0;
        while(j < commonPrefix.length && j < strs[i].length && commonPrefix[j] === strs[i][j]){
            j++
        }
        commonPrefix = commonPrefix.slice(0, j);
        if (commonPrefix.length === 0) return "";
    }
    return commonPrefix;
};

function merge(nums1: number[], m: number, nums2: number[], n: number): void {
    let i = m - 1;       // last valid in nums1
    let j = n - 1;       // last in nums2
    let k = m + n - 1;   // write index in nums1 (end)

  while (j >= 0) { // while nums2 has items
    if (i >= 0 && nums1[i] > nums2[j]) {
      nums1[k--] = nums1[i--];
    } else {
      nums1[k--] = nums2[j--];
    }
  }
};

function romanToInt(s: string): number {
    if (s.length === 0) return 0
    let total: number = 0;
    let place = 0;
    const val: Record<string, number> = { I:1, V:5, X:10, L:50, C:100, D:500, M:1000 };
    for (let i = 0; i < s.length; i++) {
        const curr = val[s[i]];
        if (curr === undefined) throw new Error(`Invalid Roman numeral: ${s[i]}`);

        const next = i + 1 < s.length ? val[s[i + 1]] ?? 0 : 0;
        total += curr < next ? -curr : curr;
    }

    return total;
};