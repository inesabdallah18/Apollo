package webservices;

import entities.Logement;
import metiers.LogementBusiness;

import javax.ws.rs.*;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
@Path("/logement")
public class LogementRessources {
    LogementBusiness help = new LogementBusiness();
    // Méthode pour récupérer tous les logements
    @GET
    @Path("/getAll")
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAll(){
        return Response
                .ok()
                .entity(help.getLogements())
                .build();
    }



    // Ajouter un endpoint pour la suppression
    @DELETE
    @Path("/delete/{reference}")
    @Produces(MediaType.APPLICATION_JSON)  // Spécifie que la réponse est en JSON
    public Response deleteLogement(@PathParam("reference") int reference) {
        boolean isDeleted = help.deleteLogement(reference);

        if (isDeleted) {
            // Renvoie un objet JSON avec un message de succès
            return Response.status(200)
                    .entity("{\"message\":\"Logement supprimé avec succès\"}")
                    .build();
        } else {
            // Renvoie un objet JSON avec un message d'erreur
            return Response.status(404)
                    .entity("{\"message\":\"Logement non trouvé\"}")
                    .build();
        }
    }

    // Méthode pour ajouter un logement
    @POST
    @Produces(MediaType.APPLICATION_JSON)
    @Consumes(MediaType.APPLICATION_JSON)
    @Path("/add")
    public Response addLogement(Logement logement) {
        help.addLogement(logement);
        return Response.status(200)
                .entity(logement)  // Retourne le logement ajouté
                .build();
    }


}
