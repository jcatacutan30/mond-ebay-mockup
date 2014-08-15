var ebayMockupApp = angular.module('ebayMockupApp', []);

var ebayMockupAppCtrl = function($scope){
    var countryImg = {
        "uk": "images/ctry-uk.gif",
        "us": "images/ctry-us.gif",
        "au": "images/ctry-au.gif",
        "fr": "images/ctry-fr.gif",
        "de": "images/ctry-de.gif",
        "os": "images/ctry-os.gif",
        "it": "images/ctry-it.gif",
        "be": "images/ctry-be.gif"
    };
    $scope.c = "asdf";
    $scope.countries = ["uk", "us", "au", "fr", "de", "os", "it", "be"];
    $scope.currentCountryImage = "images/ctry-uk.gif";
    $scope.currentCountry = "uk";
    $scope.selectCountry = function(country){
        //alert(countryImg[country]);
        $scope.currentCountryImage = countryImg[country];
        $scope.currentCountry = country;
    }
};

ebayMockupApp.controller('ebayMockupAppCtrl', ['$scope', ebayMockupAppCtrl]);