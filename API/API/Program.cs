using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowSpecificOrigin", policy =>
    {
        policy.WithOrigins("http://localhost:3000") // ROTA DO FRONT
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

builder.Services.AddDbContext<AppDataContext>();
var app = builder.Build();

app.UseCors("AllowSpecificOrigin");

app.MapGet("/", () => "FELIPE UEMURA");

app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrado");
});

app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

app.MapPatch("/api/chamado/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    var chamadoAlterar = ctx.Chamados.FirstOrDefault(c => c.Id == id);

    if(chamadoAlterar is null)
    {
        return Results.NotFound("Chamado nao encontrado...");
    }

    if(chamadoAlterar.Status == "Aberto")
    {
        chamadoAlterar.Status = "Em atendimento";
    }else if(chamadoAlterar.Status == "Em atendimento")
    {
        chamadoAlterar.Status = "Resolvido";
    }

    ctx.Chamados.Update(chamadoAlterar);
    ctx.SaveChanges();

    return Results.Ok(chamadoAlterar);
});

app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    var naoResolvidos = ctx.Chamados.Where(n => n.Status == "Aberto");
    return Results.Ok(naoResolvidos);
});

app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    var naoResolvidos = ctx.Chamados.Where(n => n.Status == "Resolvido");
    return Results.Ok(naoResolvidos);
});

app.Run();
