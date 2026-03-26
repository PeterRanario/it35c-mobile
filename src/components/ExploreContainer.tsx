import { IonAlert, IonBadge, IonButton, IonItem, IonLabel, IonList } from '@ionic/react';
import './ExploreContainer.css';

interface ContainerProps { }

const ExploreContainer: React.FC<ContainerProps> = () => {
  function presentAlert(arg0: { header: string; subHeader: string; message: string; buttons: string[]; }): void {
    throw new Error('Function not implemented.');
  }

  return (
    <div id="container">
       <>
      <IonButton id="present-alert">Tuploka Ko</IonButton>
      <IonAlert
        trigger="present-alert"
        header="A Short Title Is Best"
        subHeader="A Sub Header Is Optional"
        message="A message should be a short, complete sentence."
        buttons={['Action']}
      ></IonAlert>

      <IonList>
      <IonItem>
        <IonLabel>Followers</IonLabel>
        <IonBadge color="primary">22k</IonBadge>
      </IonItem>
      <IonItem>
        <IonLabel>Likes</IonLabel>
        <IonBadge color="secondary">118k</IonBadge>
      </IonItem>
      <IonItem>
        <IonLabel>Stars</IonLabel>
        <IonBadge color="tertiary">34k</IonBadge>
      </IonItem>
      <IonItem>
        <IonLabel>Completed</IonLabel>
        <IonBadge color="success">80</IonBadge>
      </IonItem>
      <IonItem>
        <IonLabel>Warnings</IonLabel>
        <IonBadge color="warning">70</IonBadge>
      </IonItem>
      <IonItem>
        <IonLabel>Notifications</IonLabel>
        <IonBadge color="danger">1000</IonBadge>
      </IonItem>
      </IonList>
      </>

    </div>
  );
};

export default ExploreContainer;
