import { 
  IonButton, 
  IonContent, 
  IonHeader, 
  IonInput, 
  IonItem, 
  IonLabel, 
  IonPage, 
  IonTextarea, 
  IonTitle, 
  IonToolbar 
} from '@ionic/react';
import React, { useState } from 'react';
import './Tab2.css';

const Tab2: React.FC = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Creando repositorio:', { name, description });
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Crear Repositorio</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <div className="form-container">
          <form onSubmit={handleSubmit}>
            <IonItem>
              <IonLabel position="stacked">Nombre del Repositorio</IonLabel>
              <IonInput 
                value={name} 
                placeholder="Ej. mi-proyecto-ionic"
                onIonInput={e => setName(e.detail.value!)} 
                required
              />
            </IonItem>

            <IonItem>
              <IonLabel position="stacked">Descripción</IonLabel>
              <IonTextarea 
                value={description} 
                placeholder="Añade una descripción opcional"
                onIonInput={e => setDescription(e.detail.value!)} 
              />
            </IonItem>

            <div className="ion-padding">
              <IonButton type="submit" expand="block">
                Crear Repositorio
              </IonButton>
            </div>
          </form>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;