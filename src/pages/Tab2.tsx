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
  IonToolbar,
  IonToast,
  IonLoading
} from '@ionic/react';
import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { createGitHubRepo } from '../services/githubService';
import './Tab2.css';

const Tab2: React.FC = () => {
  const history = useHistory();
  
  
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  
  
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!name.trim()) {
      setErrorMessage('El nombre del repositorio es obligatorio y no puede contener solo espacios.');
      return;
    }

    setIsLoading(true);

    try {
     
      await createGitHubRepo({
        name: name.trim(),
        description: description.trim(),
        private: false 
      });

      
      setToastMessage('¡Repositorio creado con éxito en GitHub!');
      setShowToast(true);

      
      setName('');
      setDescription('');

  
      setTimeout(() => {
        history.push('/tab1');
      }, 1500);

    } catch (error: any) {
     
      console.error(error);
      const apiErrorMsg = error.response?.data?.message || 'Ocurrió un error inesperado al conectar con GitHub.';
      setToastMessage(`Error: ${apiErrorMsg}`);
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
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
            
            {}
            {errorMessage && (
              <div style={{ color: 'var(--ion-color-danger)', padding: '10px', fontWeight: 'bold' }}>
                {errorMessage}
              </div>
            )}

            <IonItem>
              <IonLabel position="stacked">Nombre del Repositorio *</IonLabel>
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
              <IonButton type="submit" expand="block" disabled={isLoading}>
                {isLoading ? 'Creando...' : 'Crear Repositorio'}
              </IonButton>
            </div>
          </form>
        </div>

        {}
        <IonLoading isOpen={isLoading} message={'Enviando datos a GitHub...'} />
        
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={3000}
          position="bottom"
        />
      </IonContent>
    </IonPage>
  );
};

export default Tab2;