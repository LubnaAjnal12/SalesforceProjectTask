import { LightningElement, wire,track } from 'lwc';
import getAccounts from '@salesforce/apex/AccountController.getAccounts';
import getAccountinfo from '@salesforce/apex/AccountController.getAccountRecord';
import createAccountDetails from '@salesforce/apex/AccountController.insertAccountData';
import updateAccountDetails from '@salesforce/apex/AccountController.updateAccountDetails';
import WELCOME_MSG from '@salesforce/label/c.Welcome_Message';

export default class HelloWorld extends LightningElement 
{



     label = {
        welcome : WELCOME_MSG
     };
    @wire(getAccounts) accounts;
    @track name;

    handleAccountData(){
        getAccountinfo({ accid : '001gL00000KSL9yQAH'})
        .then((data) => {
            console.log('Account Recieved successfully', JSON.stringify(data));


        })
        .catch(error => {
            console.error('Error:', error);
        });
    }

    handleChange(event)
    {
        this.accName = event.target.value;
        // this.accNumber = event.target.value
    }

    handleSave()
    {
        createAccountDetails({acc: {Name : this.accName}})
        .then(result => {
            alert('Account created with Id: ' + result.Id);
        })
        .catch(error => {
            alert('Error: ' + error.body.message);
        });
    }


     handleIdChange(event)
    {
        this.accId = event.target.value;
    }

     handleNameChange(event)
    {
        this.Name = event.target.value;
    }

    handleUpdate() {
        updateAccountDetails({ acc: { Id: this.accId, Name: this.Name } })
        .then(result => {
            alert('Account updated. New Name: ' + result.Name);
        })
        .catch(error => {
            alert('Error: ' + error.body.message);
        });
}



}