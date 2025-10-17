public with sharing class AccountController {
    public AccountController() {
    }

    @AuraEnabled(cacheable=true)   
    public static List<Account> getAccounts() {
        return [
            SELECT Id, Name, Phone, Industry
            FROM Account
        ];
    }

    @AuraEnabled(cacheable=true)   
    public static List<Account> getAccountRecord(id accid) {
        return [
            SELECT Id, Name, Phone, Industry
            FROM Account 
             WHERE Id = :accid
        ];
    }

    @AuraEnabled   
    public static Account insertAccountData(Account acc)
    {
        insert acc;
        return acc;
    }

    @AuraEnabled
    public static Account updateAccountDetails(Account acc) {
        update acc;
        return acc;
    }



}