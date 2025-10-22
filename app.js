function MaxNumberFinder(array) {
  var maxNumber = 0;
  for (let i = 0; i < array.length; i++) {
    if (array[i] > maxNumber) {
      maxNumber = array[i];
    }
  }
  console.log(maxNumber);
}

var array1 = [1, 2, 3, 4, 5];
var array2 = [100, 20, 33, 44, 51];
var array3 = [1211, 2232, 3745, 4133, 543];

MaxNumberFinder(array1);
MaxNumberFinder(array2);
MaxNumberFinder(array3);
