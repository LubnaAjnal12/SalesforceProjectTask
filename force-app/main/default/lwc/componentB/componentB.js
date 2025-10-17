import { LightningElement,wire } from 'lwc';
import { subscribe, MessageContext } from 'lightning/messageService';
import COMPONENT_COMMUNICATION_CHANNEL from '@salesforce/messageChannel/ComponentCommunicationChannel__c';

export default class ComponentB extends LightningElement 
{
    // wire decorator is used to get the message context
    @wire(MessageContext)
    messageContext;

    subscription = null;
    receivedMessage = 'No Message Received';

    // method to subscribe to the message channel
    connectedCallback()
    {
        // console.log('connectedCallback');
        if(!this.subscription){
            // console.log('inside the subscription if ');
            this.subscription = subscribe(
                this.messageContext,
                COMPONENT_COMMUNICATION_CHANNEL,
                (payload) => this.handleMessage(payload)
            );
        }
    }

    handleMessage(payload){
        // console.log('Received Payload:', payload);
        this.receivedMessage = payload.message;
    }

    // Called when the component is removed from the DOM
    disconnectedCallback() {
        this.unsubscribeFromMessageChannel();
    }

    // Helper function to cleanly unsubscribe
    unsubscribeFromMessageChannel() {
        if (this.subscription) {
            unsubscribe(this.subscription);
            this.subscription = null; // reset reference

            console.log('Unsubscribed from message channel');
        }
    }
}