import { LightningElement } from 'lwc';

export default class ParentDecoratorExample extends LightningElement
 {
    parentMessage = 'Waiting for child...';

    handleChildEvent(event) {
        // Access the detail data from child
        this.parentMessage = event.detail.message;
    }
 }