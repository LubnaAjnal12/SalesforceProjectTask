public with sharing class StudentController {
    public StudentController() {

    }

    // Method to get all students to show in the table
   @AuraEnabled(cacheable=true)
public static List<Student__c> getStudents() {
    return [
        SELECT Id, Name, Email__c, Phone__c,
               Course__c,        // lookup Id
               Course__r.Name    // related Course Name
        FROM Student__c
        ORDER BY Name
    ];
}


// Method to delete student 
    @AuraEnabled
public static void deleteStudent(Id studentId) {
    delete [SELECT Id FROM Student__c WHERE Id = :studentId];
}
}