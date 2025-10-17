import { LightningElement, api, track, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { deleteRecord } from 'lightning/uiRecordApi';
import { getRecord } from 'lightning/uiRecordApi';
import { refreshApex } from '@salesforce/apex';

const FIELDS = ['Account.Name', 'Account.Industry', 'Account.Phone'];

export default class LdsExampleCode extends LightningElement {
    @api recordId; // Provided automatically on Record Page
    @track isEditFormVisible = false;
    wiredAccountResult; // store wire result for refreshApex

    // Get record data
    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    wiredAccount(result) {
        this.wiredAccountResult = result;
        if (result.data) {
            this.account = result.data;
        } else if (result.error) {
            this.showToast('Error loading record', result.error.body.message, 'error');
        }
    }

    // Edit button handler
    handleEdit() {
        this.isEditFormVisible = true;
    }

    // Cancel button handler
    handleCancel() {
        this.isEditFormVisible = false;
    }

    // Success handler after edit form submission
    handleSuccess() {
        this.isEditFormVisible = false;
        this.showToast('Success', 'Account updated successfully', 'success');

        // Refresh data in record view
        refreshApex(this.wiredAccountResult);
    }

    // Delete record handler
    handleDelete() {
        if (confirm('Are you sure you want to delete this record?')) {
            deleteRecord(this.recordId)
                .then(() => {
                    this.showToast('Deleted', 'Record deleted successfully', 'success');

                    // Redirect to Account List view after delete
                    this[NavigationMixin.Navigate]({
                        type: 'standard__objectPage',
                        attributes: {
                            objectApiName: 'Account',
                            actionName: 'list'
                        },
                    });
                })
                .catch(error => {
                    this.showToast('Error deleting record', error.body.message, 'error');
                });
        }
    }

    // Reusable Toast helper
    showToast(title, message, variant) {
        this.dispatchEvent(
            new ShowToastEvent({
                title: title,
                message: message,
                variant: variant
            })
        );
    }
}
