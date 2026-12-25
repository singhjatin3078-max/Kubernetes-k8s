QUESTION : Deploy a Full-Stack Application using Docker and Kubernetes (Minikube), consisting of a Frontend, Flask Backend, MongoDB, and Mongo Express.Insert names into MongoDB using Mongo Express, fetch the stored names through the Flask Backend API, and display them on the Frontend using html and css .Mongodb and Mongoexpress must be pulled via image and connected . Create Docker Images for the Frontend and Backend and then also make frontend.yaml , bakend.yaml ,mongod.yaml,Mongo-express.yaml and deploy all four components using Kubernetes.

FENRIR PROJECT - COMPLETE RUNNING NOTES
======================================

NOTE : THE URLS ARE NOT DEPLOYED ON ANY VM THESE ARE JUST LOCALLY DEPLOYED ON MY MACHINE AND TURNED OFF TOO.

PROJECT PORTS AND DOCKER IMAGES
-------------------------------

Application Ports:

  Backend (Flask)       : 5000
  Frontend              : 5500
  Mongo Express         : 8081
  MongoDB               : 27017

Docker Images:

  Frontend              : fenrir-frontend:v1
  Backend               : fenrir-backend:v1
  MongoDB               : mongo:7.0
  Mongo Express         : mongo-express:1.0.2


1. RUN PROJECT DIRECTLY (WITHOUT DOCKER)
========================================

Run the backend and frontend in separate terminals.

TERMINAL 1 - BACKEND (FLASK)
----------------------------

Commands:

    cd ~/fenrir/backend
    source .venv/bin/activate
    python app.py

Purpose:
  - Project backend directory mein jaana.
  - Python virtual environment activate karna.
  - Flask backend start karna.

Backend URL:
  http://127.0.0.1:5000


TERMINAL 2 - FRONTEND
--------------------

Commands:

    cd ~/fenrir/frontend
    python3 -m http.server 5500 --bind 127.0.0.1

Purpose:
  - Frontend directory mein jaana.
  - Python HTTP server start karna.
  - Frontend ko port 5500 par serve karna.

Frontend URL:
  http://127.0.0.1:5500


2. RUN PROJECT USING DOCKER IMAGES
==================================

Run each component in a separate terminal.

TERMINAL 1 - MONGODB
-------------------

Command:

    sudo docker run --rm -it \
    --network host \
    -v fenrir-mongo-data:/data/db \
    mongo:7.0 \
    mongod --bind_ip 127.0.0.1

Purpose:
  - MongoDB container start karta hai.
  - --network host host machine ka network use karta hai.
  - -v fenrir-mongo-data:/data/db MongoDB data ko Docker volume mein persist karta hai.
  - --bind_ip 127.0.0.1 MongoDB ko localhost par bind karta hai.


TERMINAL 2 - MONGO EXPRESS
--------------------------

Command:

    sudo docker run --rm -it \
    --network host \
    -e ME_CONFIG_MONGODB_URL="mongodb://127.0.0.1:27017/" \
    -e ME_CONFIG_BASICAUTH_ENABLED=true \
    -e ME_CONFIG_BASICAUTH_USERNAME=admin \
    -e ME_CONFIG_BASICAUTH_PASSWORD=fenrirui123 \
    mongo-express:1.0.2

Purpose:
  - Mongo Express web interface start karta hai.
  - MongoDB se port 27017 par connect karta hai.
  - Basic authentication enable karta hai.


TERMINAL 3 - BACKEND (FLASK)
----------------------------

Command:

    sudo docker run --rm -it \
    --network host \
    fenrir-backend:v1

Purpose:
  - Backend Docker image se Flask application start karta hai.
  - Host network use karta hai.
  - Backend port 5000 par accessible hota hai.


TERMINAL 4 - FRONTEND (NGINX)
-----------------------------

Command:

    sudo docker run --rm -it \
    -p 5500:80 \
    fenrir-frontend:v1

Purpose:
  - Frontend Docker container start karta hai.
  - -p 5500:80 host port 5500 ko container port 80 se map karta hai.
  - Nginx frontend serve karta hai.

Port Mapping:
  Host Machine:5500  --->  Container:80


3. RUN PROJECT USING KUBERNETES (MINIKUBE)
==========================================

STEP 1 - START KUBERNETES CLUSTER (CREATE NODE)
------------------------------------------------

Commands:

    minikube start --driver=docker
    minikube status
    kubectl get nodes -o wide

Purpose:
  - minikube start --driver=docker : Minikube cluster start karta hai aur default single-node cluster create karta hai.
  - minikube status : Cluster, kubelet aur API server ka status check karta hai.
  - kubectl get nodes -o wide : Kubernetes nodes ki detailed information display karta hai.

Expected Node Status:
  Ready


STEP 2 - START KUBERNETES DASHBOARD
-----------------------------------

Commands:

    minikube addons enable dashboard
    minikube dashboard

Purpose:
  - minikube addons enable dashboard : Kubernetes Dashboard addon enable karta hai.
  - minikube dashboard : Dashboard browser mein open karta hai.

Important:
  Dashboard wala terminal running rehne dena.


STEP 3 - LOAD DOCKER IMAGES INTO MINIKUBE
-----------------------------------------

Commands:

    minikube image load fenrir-backend:v1
    minikube image load fenrir-frontend:v1
    minikube image load mongo:7.0
    minikube image load mongo-express:1.0.2

Purpose:
  - Backend image Minikube mein load karta hai.
  - Frontend image Minikube mein load karta hai.
  - MongoDB image Minikube mein load karta hai.
  - Mongo Express image Minikube mein load karta hai.

Verify loaded images:

    minikube image ls

Note:
  Images ko dobara load karne ki zarurat nahi hai jab tak cluster naya create na karo ya image update na karo.


STEP 4 - NAVIGATE TO KUBERNETES YAML FOLDER
-------------------------------------------

Commands:

    cd ~/fenrir/k8s
    ls

Purpose:
  - cd ~/fenrir/k8s : Kubernetes YAML folder open karta hai.
  - ls : Saari YAML files display karta hai.

Kubernetes folder structure:

    k8s/
    |-- mongo.yaml
    |-- mongo-express.yaml
    |-- backend.yaml
    `-- frontend.yaml


STEP 5 - DEPLOY MONGODB
-----------------------

Commands:

    kubectl apply -f mongo.yaml
    kubectl get pods
    kubectl get svc
    kubectl rollout status deployment/mongo

Purpose:
  - kubectl apply -f mongo.yaml : MongoDB Deployment aur Service create karta hai.
  - kubectl get pods : MongoDB Pod ka status check karta hai.
  - kubectl get svc : MongoDB Service check karta hai.
  - kubectl rollout status deployment/mongo : MongoDB Deployment ready hone ka wait karta hai.

Important:
  MongoDB ready hone ke baad next component deploy karo.


STEP 6 - DEPLOY MONGO EXPRESS
-----------------------------

Commands:

    kubectl apply -f mongo-express.yaml
    kubectl get pods
    kubectl logs deployment/mongo-express

Purpose:
  - kubectl apply -f mongo-express.yaml : Mongo Express Deployment aur Service create karta hai.
  - kubectl get pods : Mongo Express Pod ka status check karta hai.
  - kubectl logs deployment/mongo-express : Mongo Express ke logs display karta hai.


STEP 7 - DEPLOY BACKEND (FLASK)
-------------------------------

Commands:

    kubectl apply -f backend.yaml
    kubectl get pods
    kubectl logs deployment/backend

Purpose:
  - kubectl apply -f backend.yaml : Backend Deployment aur Service create karta hai.
  - kubectl get pods : Backend Pod ka status check karta hai.
  - kubectl logs deployment/backend : Backend ke logs display karta hai.


STEP 8 - DEPLOY FRONTEND
------------------------

Commands:

    kubectl apply -f frontend.yaml
    kubectl get pods
    kubectl get svc

Purpose:
  - kubectl apply -f frontend.yaml : Frontend Deployment aur Service create karta hai.
  - kubectl get pods : Frontend Pod ka status check karta hai.
  - kubectl get svc : Frontend Service check karta hai.


KUBERNETES DEPLOYMENT SEQUENCE
------------------------------

Always deploy components in this sequence:

    1. MongoDB
    2. Mongo Express
    3. Backend (Flask)
    4. Frontend

All four components deployed successfully.


STEP 9 - CHECK ALL KUBERNETES RESOURCES
---------------------------------------

Useful commands:

    kubectl get all
    kubectl get pods
    kubectl get deployments
    kubectl get services
    kubectl get replicasets
    kubectl get pods -o wide
    kubectl get events --sort-by=.metadata.creationTimestamp

Purpose:
  - kubectl get all : Main workloads aur services ki summary display karta hai.
  - kubectl get pods : All Pods ka status display karta hai.
  - kubectl get deployments : All Deployments display karta hai.
  - kubectl get services : All Services display karta hai.
  - kubectl get replicasets : ReplicaSets ki information display karta hai.
  - kubectl get pods -o wide : Pods ke IP aur node details display karta hai.
  - kubectl get events --sort-by=.metadata.creationTimestamp : Recent Kubernetes events display karta hai.

Most useful command:

    kubectl get all


STEP 10 - PORT FORWARDING (APPLICATION ACCESS)
----------------------------------------------

Port forwarding ke liye 3 separate terminals open karo.

TERMINAL 1 - FRONTEND

    kubectl port-forward service/frontend 5500:80

Purpose:
  Host port 5500 ko Frontend Service port 80 se connect karta hai.

TERMINAL 2 - BACKEND

    kubectl port-forward service/backend 5000:5000

Purpose:
  Host port 5000 ko Backend Service port 5000 se connect karta hai.

TERMINAL 3 - MONGO EXPRESS

    kubectl port-forward service/mongo-express 8081:8081

Purpose:
  Host port 8081 ko Mongo Express Service port 8081 se connect karta hai.


APPLICATION URLS
----------------

Frontend:
  http://127.0.0.1:5500

Backend Health:
  http://127.0.0.1:5000/api/health

Backend Names API:
  http://127.0.0.1:5000/api/names

Mongo Express:
  http://127.0.0.1:8081

Kubernetes Dashboard:
  Open using the command: minikube dashboard

Mongo Express credentials:

    Username : admin
    Password : fenrirui123


4. KUBERNETES DEBUGGING COMMANDS
================================

Useful commands:

    kubectl describe pod POD_NAME
    kubectl logs POD_NAME
    kubectl logs deployment/backend
    kubectl logs deployment/mongo
    kubectl get pods -w
    kubectl describe deployment backend
    kubectl describe deployment frontend
    kubectl get endpoints

Purpose:
  - kubectl describe pod POD_NAME : Specific Pod ki detailed information aur events display karta hai.
  - kubectl logs POD_NAME : Specific Pod ke logs display karta hai.
  - kubectl logs deployment/backend : Backend Deployment ke logs display karta hai.
  - kubectl logs deployment/mongo : MongoDB Deployment ke logs display karta hai.
  - kubectl get pods -w : Pods ka live status monitor karta hai.
  - kubectl describe deployment backend : Backend Deployment ki detailed information display karta hai.
  - kubectl describe deployment frontend : Frontend Deployment ki detailed information display karta hai.
  - kubectl get endpoints : Services ke backend Pod endpoints check karta hai.

Example debugging sequence:

    kubectl get pods
    kubectl logs deployment/backend
    kubectl logs deployment/mongo
    kubectl describe deployment frontend
    kubectl get endpoints


5. STOP KUBERNETES PROJECT
==========================

Jab project ka kaam complete ho jaaye, following steps perform karo.

    1. Frontend port-forward terminal mein Ctrl + C press karo.
    2. Backend port-forward terminal mein Ctrl + C press karo.
    3. Mongo Express port-forward terminal mein Ctrl + C press karo.
    4. Dashboard terminal mein Ctrl + C press karo.
    5. Cluster stop karne ke liye command run karo:

           minikube stop

Purpose:
  minikube stop cluster ko stop karta hai.

Important:
  - minikube stop cluster ko stop karta hai.
  - Deployments aur YAML resources delete nahi hote.
  - Next time minikube start --driver=docker se cluster resume kar sakte ho.
  - minikube delete mat chalana, kyunki woh complete Minikube cluster delete kar deta hai.


6. DAILY STARTUP CHEAT SHEET
============================

Jab bhi Ubuntu start karo aur Fenrir project dobara run karna ho, following sequence follow karo.

TERMINAL 1 - START KUBERNETES CLUSTER

    minikube start --driver=docker

Purpose:
  Existing Kubernetes cluster start karta hai.

TERMINAL 2 - OPEN KUBERNETES DASHBOARD

    minikube dashboard

Purpose:
  Kubernetes Dashboard browser mein open karta hai.

TERMINAL 3 - CHECK KUBERNETES RESOURCES

    kubectl get nodes
    kubectl get pods
    kubectl get svc

Purpose:
  Nodes, Pods aur Services ka status check karta hai.

TERMINAL 4 - FRONTEND PORT FORWARDING

    kubectl port-forward service/frontend 5500:80

TERMINAL 5 - BACKEND PORT FORWARDING

    kubectl port-forward service/backend 5000:5000

TERMINAL 6 - MONGO EXPRESS PORT FORWARDING

    kubectl port-forward service/mongo-express 8081:8081


OPEN APPLICATION IN BROWSER
---------------------------

Frontend:
  http://127.0.0.1:5500

Backend Health:
  http://127.0.0.1:5000/api/health

Backend Names API:
  http://127.0.0.1:5000/api/names

Mongo Express:
  http://127.0.0.1:8081

Mongo Express Login:

    Username : admin
    Password : fenrirui123


7. QUICK COMMAND REVISION
=========================

START MINIKUBE
  Command:  minikube start --driver=docker

CHECK MINIKUBE STATUS
  Command:  minikube status

CHECK NODES
  Command:  kubectl get nodes

OPEN DASHBOARD
  Command:  minikube dashboard

LIST PODS
  Command:  kubectl get pods

LIST SERVICES
  Command:  kubectl get svc

LIST DEPLOYMENTS
  Command:  kubectl get deployments

CHECK ALL RESOURCES
  Command:  kubectl get all

APPLY YAML FILE
  Command:  kubectl apply -f FILE_NAME.yaml

CHECK POD LOGS
  Command:  kubectl logs POD_NAME

CHECK DEPLOYMENT LOGS
  Command:  kubectl logs deployment/DEPLOYMENT_NAME

DESCRIBE POD
  Command:  kubectl describe pod POD_NAME

WATCH PODS
  Command:  kubectl get pods -w

CHECK ENDPOINTS
  Command:  kubectl get endpoints

PORT FORWARD
  Command:  kubectl port-forward service/SERVICE_NAME LOCAL_PORT:SERVICE_PORT

STOP CLUSTER
  Command:  minikube stop

DELETE CLUSTER (USE WITH CAUTION)
  Command:  minikube delete


IMPORTANT REMINDERS
===================

  - Regular project usage ke liye minikube stop use karo.
  - minikube delete use mat karo, jab tak cluster ko permanently delete karna na ho.
  - MongoDB ko ready hone do before deploying the next component.
  - Port-forwarding ke liye separate terminals use karo.
  - Mongo Express login details securely store karo.


END OF FENRIR PROJECT NOTES
===========================