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
import React, { useState, useEffect } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { createGitHubRepo, updateGitHubRepo } from '../services/githubService';
import { Repository } from '../interfaces/Repository';
import './Tab2.css';

const Tab2: React.FC = () => {
  const history = useHistory();
  const location = useLocation<any>();

  const repoToEdit = location.state?.repoToEdit;

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [originalName, setOriginalName] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    if (repoToEdit) {
      setIsEditing(true);
      setName(repoToEdit.name);
      setDescription(repoToEdit.description || '');
      setOriginalName(repoToEdit.name);
    }
  }, [repoToEdit]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setToastMessage('El nombre del repositorio es obligatorio');
      setShowToast(true);
      return;
    }

    setIsLoading(true);

    try {
      if (isEditing && repoToEdit?.owner?.login) {
   
        const res = await updateGitHubRepo(
          repoToEdit.owner.login, 
          originalName, 
          { 
            name: name.trim(), 
            description: description.trim() || undefined 
          }
        );

   
        const updatedRepo: Repository = {
          id: repoToEdit.id, // Mantenemos el mismo ID
          name: res.name,
          full_name: res.full_name,
          owner: res.owner,
          description: res.description || 'Sin descripción disponible',
          language: repoToEdit.language, // Conservamos el lenguaje que ya tenía
          avatarurl: res.owner?.avatar_url,
          private: res.private,
          html_url: res.html_url,
          stargazers_count: res.stargazers_count || 0,
          forks_count: res.forks_count || 0,
          updated_at: res.updated_at
        };

        setToastMessage('✅ Repositorio actualizado correctamente');
        setShowToast(true);

       
        setTimeout(() => {
          setName('');
          setDescription('');
          setIsEditing(false);
          setOriginalName('');
          history.push('/tab1', { refresh: true, updatedRepo: updatedRepo });
        }, 800);

      } else {
        
        await createGitHubRepo({
          name: name.trim(),
          description: description.trim() || undefined,
          private: false
        });
        
        setToastMessage('✅ Repositorio creado con éxito!');
        setShowToast(true);

       
        setTimeout(() => {
          setName('');
          setDescription('');
          setIsEditing(false);
          setOriginalName('');
          history.push('/tab1', { refresh: true });
        }, 800);
      }

    } catch (error: any) {
      const msg = error.response?.data?.message || 'Error inesperado';
      setToastMessage(`❌ ${msg}`);
      setShowToast(true);
    } finally {
      setIsLoading(false);
    }
  };

  const title = isEditing ? `Editar: ${originalName}` : 'Crear Repositorio';
  const buttonText = isEditing ? 'Guardar Cambios' : 'Crear Repositorio';

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>{title}</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding">
        <form onSubmit={handleSubmit}>
          <IonItem>
            <IonLabel position="stacked">Nombre del Repositorio *</IonLabel>
            <IonInput 
              value={name} 
              placeholder="Ej. mi-proyecto-awesome"
              onIonInput={e => setName(e.detail.value!)} 
              required
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Descripción</IonLabel>
            <IonTextarea 
              value={description} 
              placeholder="Descripción del repositorio..."
              onIonInput={e => setDescription(e.detail.value!)} 
              rows={5}
            />
          </IonItem>

          <div className="ion-padding-top">
            <IonButton type="submit" expand="block" disabled={isLoading}>
              {isLoading ? 'Procesando...' : buttonText}
            </IonButton>
          </div>
        </form>

        <IonLoading isOpen={isLoading} message={'Enviando a GitHub...'} />
        
        <IonToast
          isOpen={showToast}
          onDidDismiss={() => setShowToast(false)}
          message={toastMessage}
          duration={2000}
        />
      </IonContent>
    </IonPage>
  );
};

export default Tab2;