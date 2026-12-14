(function () {
"use strict";

angular.module('common')
.service('MenuService', MenuService);


MenuService.$inject = ['$http', 'ApiPath'];
function MenuService($http, ApiPath) {
  var service = this;

  service.getCategories = function () {
    return $http.get(ApiPath + '/categories.json').then(function (response) {
      return response.data;
    });
  };


  service.getMenuItems = function (category) {
    return $http.get(ApiPath + '/menu_items/' + category + '.json').then(function (response) {
      return response.data;
    });
  };

  service.getMenuItem = function (shortName) {
    var numberStart = shortName.search(/[0-9]/);
    var category = shortName.substring(0, numberStart);
    var number = shortName.substring(numberStart);

    return $http.get('https://coursera-jhu-default-rtdb.firebaseio.com/menu_items/' + category + '/menu_items/' + number + '.json').then(function (response) {
      return response.data;
    });
  };

}



})();
