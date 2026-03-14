using Microsoft.EntityFrameworkCore;
using BowlingLeagueAPI.Data;

var builder = WebApplication.CreateBuilder(args);

// Configure JSON serialization to use PascalCase property names
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = null;
    });
builder.Services.AddOpenApi();

// Configure database connection to SQLite
var dbPath = "/Users/jaydenbrown/Desktop/IS 413/Mission 10 Assignment/BowlingLeague.sqlite";
builder.Services.AddDbContext<BowlingLeagueContext>(options =>
    options.UseSqlite($"Data Source={dbPath}"));

// Configure CORS to allow requests from React app
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:3000", "http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod()
                  .AllowCredentials();
        });
});

var app = builder.Build();

// Enable OpenAPI documentation in development
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors("AllowReactApp");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
