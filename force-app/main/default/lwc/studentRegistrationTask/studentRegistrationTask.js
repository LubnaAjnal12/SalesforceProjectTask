import { LightningElement } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


export default class StudentRegistrationTask extends LightningElement 
{

    // Handle Student Form Validation before inserting
    handleSubmit(event) {
        // Stop form from submitting automatically
        event.preventDefault();

        // Get form fields
        const fields = event.detail.fields;

        // Validate email
        if (!fields.Email__c) {
            this.showToast('Error', 'Email is required!', 'error');
            return; // Stop submission
        }

        // If validation passes, submit the form manually
        this.template.querySelector('lightning-record-edit-form').submit(fields);
    }
    
    handleSuccess(event) {
        const studentId = event.detail.id;
        const toastMessage = 'Student created successfully!';

        this.showToast('Success', toastMessage, 'success');
        console.log('Student created successfully!',studentId);
        // this.template.querySelector('lightning-record-edit-form').reset();

        // Notify parent to refresh table
        this.dispatchEvent(new CustomEvent('formsubmit', {
            detail: { studentId: studentId }
        }));
    }

    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({ title, message, variant })
        );
    }
}