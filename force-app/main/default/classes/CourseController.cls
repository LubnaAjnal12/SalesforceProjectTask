public with sharing class CourseController {
    public CourseController() {

    }

// Method to get all courses to show in the table
    @AuraEnabled(cacheable=true)
    public static List<Course__c> getCourses() {
        return [SELECT Id, Name, Course_Code__c, Duration__c, Fees__c, Seats__c, Is_Active__c FROM Course__c ORDER BY Name];
    }

// Method to delete course
    @AuraEnabled
public static void deleteCourse(Id courseId) {
    delete [SELECT Id FROM Course__c WHERE Id = :courseId];
}

@AuraEnabled(cacheable=true)
    public static List<Course__c> getActiveCourses() {
        return [SELECT Id, Name FROM Course__c WHERE Is_Active__c = TRUE ORDER BY Name];
    }

}